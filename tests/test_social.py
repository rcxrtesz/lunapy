"""
Pruebas de la comunidad de la API (api/social.php): perfiles públicos, seguir, bloquear y ranking.
Usa el mismo servidor PHP de prueba que tests/test_api.py, con su propia base SQLite.

    python -m unittest tests.test_social
"""

import unittest

from tests.test_api import PHP, ServidorApi

CLAVE = "contraseña-segura"
ANA, BEA, CARLA = "ana@lunapy.test", "bea@lunapy.test", "carla@lunapy.test"


def resumen(nombre, xp=0, **extra):
    return {"nombre": nombre, "avatar": "kuromi", "bio": "hola", "xp": xp, "nivel": 2, "racha": 3,
            "racha_dia": "2026-11-28", "logros": ["first-run"], "cursos": [{"id": "python", "lecciones": 4}],
            "semana": "2026-11-23", "xp_semana": xp, "desde": 1700000000000, **extra}


@unittest.skipUnless(PHP, "PHP no está instalado")
class SocialTests(ServidorApi):
    EMAILS = [ANA, BEA, CARLA, "dani@lunapy.test"]

    @classmethod
    def setUpClass(cls):
        super().setUpClass()
        cls.tokens = {}

    def cuenta(self, email):
        """Crea (una vez) y devuelve el token de una cuenta verificada."""
        if email not in self.tokens:
            self.register(email, CLAVE)
            status, body = self.verify(email)
            self.assertEqual(status, 200, body)
            self.tokens[email] = body["token"]
        return self.tokens[email]

    def perfil(self, email, usuario, publico=True, xp=0):
        t = self.cuenta(email)
        status, body = self.call("PUT", "perfil", {"usuario": usuario, "publico": publico, "resumen": resumen(usuario.title(), xp)}, t)
        self.assertEqual(status, 200, body)
        return t

    def test_10_username_rules(self):
        t = self.cuenta(ANA)
        self.assertEqual(self.call("GET", "perfil", token=t), (200, {"usuario": None, "publico": False, "seguidores": 0, "siguiendo": 0}))
        self.assertEqual(self.call("PUT", "perfil", {"publico": True}, t)[0], 400)  # sin nombre de usuario aún
        self.assertEqual(self.call("GET", "buscar?q=an", token=t)[0], 403)        # la comunidad exige @usuario
        for malo in ["ab", "con espacio", "ñandú", "x" * 21]:
            self.assertEqual(self.call("PUT", "perfil", {"usuario": malo}, t)[0], 400, malo)
        self.assertEqual(self.call("PUT", "perfil", {"usuario": "admin"}, t)[0], 409)
        status, body = self.call("PUT", "perfil", {"usuario": " @Ana_Luna "}, t)
        self.assertEqual((status, body["usuario"], body["publico"]), (200, "ana_luna", False))  # privado por defecto
        # Otra cuenta no puede quedarse el mismo nombre
        self.assertEqual(self.call("PUT", "perfil", {"usuario": "ANA_LUNA"}, self.cuenta(BEA))[0], 409)
        self.assertEqual(self.call("GET", "perfil")[0], 401)


    def test_11_private_profiles_are_invisible(self):
        ta = self.perfil(ANA, "ana_luna", publico=False)
        tb = self.perfil(BEA, "bea", publico=True)
        # Bea no encuentra ni ve a Ana mientras es privada; la respuesta es la de un perfil inexistente
        self.assertEqual(self.call("GET", "buscar?q=ana", token=tb), (200, {"resultados": []}))
        privado = self.call("GET", "u/ana_luna", token=tb)
        self.assertEqual(privado[0], 404)
        self.assertEqual(privado, self.call("GET", "u/no_existe", token=tb))
        self.assertEqual(self.call("POST", "seguir", {"usuario": "ana_luna"}, tb)[0], 404)
        # Ana sí se ve a sí misma
        status, body = self.call("GET", "u/ana_luna", token=ta)
        self.assertEqual((status, body["yo"]), (200, True))
        # Al hacerse pública aparece, sin datos privados
        self.call("PUT", "perfil", {"publico": True}, ta)
        status, body = self.call("GET", "buscar?q=ANA", token=tb)
        self.assertEqual([r["usuario"] for r in body["resultados"]], ["ana_luna"])
        status, body = self.call("GET", "u/ana_luna", token=tb)
        self.assertEqual(status, 200, body)
        self.assertEqual(body["resumen"]["nombre"], "Ana_Luna")
        texto = str(body)
        for privado in [ANA, "birthday", "gender", "contrasena"]:
            self.assertNotIn(privado, texto)


    def test_12_search_by_name_and_wildcards(self):
        tb = self.perfil(BEA, "bea")
        self.perfil(CARLA, "carla", xp=5)
        self.assertEqual([r["usuario"] for r in self.call("GET", "buscar?q=Carla", token=tb)[1]["resultados"]], ["carla"])
        self.assertEqual(self.call("GET", "buscar?q=%25%25", token=tb)[1]["resultados"], [])  # «%» no es comodín
        self.assertEqual(self.call("GET", "buscar?q=__", token=tb)[1]["resultados"], [])
        self.assertEqual(self.call("GET", "buscar?q=c", token=tb)[1]["resultados"], [])        # mínimo 2 letras
        # No se encuentra a sí misma
        self.assertEqual(self.call("GET", "buscar?q=bea", token=tb)[1]["resultados"], [])


    def test_13_follow_unfollow_and_counts(self):
        ta = self.perfil(ANA, "ana_luna")
        tb = self.perfil(BEA, "bea")
        self.assertEqual(self.call("POST", "seguir", {"usuario": "ana_luna"}, ta)[0], 400)  # a sí misma
        self.assertEqual(self.call("POST", "seguir", {"usuario": "@ana_luna"}, tb), (200, {"ok": True}))
        self.assertEqual(self.call("POST", "seguir", {"usuario": "ana_luna"}, tb), (200, {"ok": True}))  # repetir no duplica
        body = self.call("GET", "u/ana_luna", token=tb)[1]
        self.assertEqual((body["la_sigo"], body["me_sigue"], body["seguidores"]), (True, False, 1))
        self.assertEqual([x["usuario"] for x in self.call("GET", "seguidores", token=ta)[1]["lista"]], ["bea"])
        self.assertEqual([x["usuario"] for x in self.call("GET", "siguiendo", token=tb)[1]["lista"]], ["ana_luna"])
        self.assertEqual(self.call("GET", "perfil", token=ta)[1]["seguidores"], 1)
        # Si Bea se hace privada, deja de aparecer en la lista de Ana
        self.call("PUT", "perfil", {"publico": False}, tb)
        self.assertEqual(self.call("GET", "seguidores", token=ta)[1]["lista"], [])
        self.call("PUT", "perfil", {"publico": True}, tb)
        # Ana quita a Bea de sus seguidores
        self.assertEqual(self.call("POST", "quitar-seguidor", {"usuario": "bea"}, ta)[0], 200)
        self.assertEqual(self.call("GET", "siguiendo", token=tb)[1]["lista"], [])
        self.call("POST", "seguir", {"usuario": "ana_luna"}, tb)
        self.assertEqual(self.call("POST", "dejar-de-seguir", {"usuario": "ana_luna"}, tb)[0], 200)
        self.assertEqual(self.call("GET", "seguidores", token=ta)[1]["lista"], [])


    def test_14_blocking(self):
        ta = self.perfil(ANA, "ana_luna")
        tb = self.perfil(BEA, "bea")
        self.call("POST", "seguir", {"usuario": "bea"}, ta)
        self.call("POST", "seguir", {"usuario": "ana_luna"}, tb)
        self.assertEqual(self.call("POST", "bloquear", {"usuario": "bea"}, ta), (200, {"ok": True}))
        # Se deja de seguir en los dos sentidos y ninguna ve a la otra
        self.assertEqual(self.call("GET", "siguiendo", token=ta)[1]["lista"], [])
        self.assertEqual(self.call("GET", "siguiendo", token=tb)[1]["lista"], [])
        self.assertEqual(self.call("GET", "u/ana_luna", token=tb)[0], 404)
        self.assertEqual(self.call("GET", "u/bea", token=ta)[0], 404)
        self.assertEqual(self.call("GET", "buscar?q=ana", token=tb)[1]["resultados"], [])
        self.assertEqual(self.call("POST", "seguir", {"usuario": "ana_luna"}, tb)[0], 404)
        self.assertEqual(self.call("GET", "bloqueadas", token=ta)[1]["lista"], [{"usuario": "bea", "resumen": None}])
        self.assertEqual(self.call("GET", "bloqueadas", token=tb)[1]["lista"], [])  # Bea no sabe que la han bloqueado
        self.assertEqual(self.call("POST", "desbloquear", {"usuario": "bea"}, ta)[0], 200)
        self.assertEqual(self.call("GET", "u/ana_luna", token=tb)[0], 200)


    def test_15_ranking_and_summary_from_sync(self):
        ta = self.perfil(ANA, "ana_luna", xp=10)
        self.perfil(BEA, "bea", xp=40)
        self.perfil(CARLA, "carla", xp=99)
        self.call("POST", "seguir", {"usuario": "bea"}, ta)
        lista = self.call("GET", "ranking", token=ta)[1]["lista"]
        self.assertEqual([(x["usuario"], x["yo"]) for x in lista], [("bea", False), ("ana_luna", True)])  # Carla no: no la sigue
        # La sincronización del progreso actualiza el resumen
        status, body = self.call("GET", "estado", token=ta)
        rev = body["revision"]
        self.assertEqual(self.call("PUT", "estado", {"revision_base": rev, "datos": {"version": 1}, "resumen": resumen("Ana", 70)}, ta)[0], 200)
        lista = self.call("GET", "ranking", token=ta)[1]["lista"]
        self.assertEqual([x["usuario"] for x in lista], ["ana_luna", "bea"])
        self.assertEqual(lista[0]["resumen"]["xp_semana"], 70)


    def test_16_summary_is_sanitised(self):
        t = self.perfil("dani@lunapy.test", "dani")
        sucio = resumen("<b>Dani</b>" + "x" * 50, xp=-5, avatar="../../etc", logros=["ok", "<script>", 3],
                        cursos=[{"id": "cobol", "lecciones": 1}, {"id": "css", "lecciones": "9"}], email="dani@lunapy.test", birthday="2000-01-01")
        self.call("PUT", "perfil", {"resumen": sucio}, t)
        r = self.call("GET", "u/dani", token=t)[1]["resumen"]
        self.assertEqual(len(r["nombre"]), 30)
        self.assertEqual((r["xp"], r["avatar"], r["logros"], r["cursos"]), (0, None, ["ok"], [{"id": "css", "lecciones": 0}]))
        self.assertNotIn("email", r)
        self.assertNotIn("birthday", r)


    def test_16b_all_time_top_five(self):
        ta = self.perfil(ANA, "ana_luna", xp=10)
        self.perfil(BEA, "bea", xp=40)
        self.perfil(CARLA, "carla", xp=99)
        # Dani tiene el máximo, pero es privado: no sale en el top de las demás
        self.perfil("dani@lunapy.test", "dani", publico=False, xp=500)
        top = self.call("GET", "ranking", token=ta)[1]["top"]
        self.assertEqual([(x["usuario"], x["yo"]) for x in top][:3], [("carla", False), ("bea", False), ("ana_luna", True)])
        self.assertNotIn("dani", [x["usuario"] for x in top])
        self.assertLessEqual(len(top), 5)
        # Una persona bloqueada no aparece
        self.call("POST", "bloquear", {"usuario": "carla"}, ta)
        self.assertNotIn("carla", [x["usuario"] for x in self.call("GET", "ranking", token=ta)[1]["top"]])
        self.call("POST", "desbloquear", {"usuario": "carla"}, ta)
        self.call("PUT", "perfil", {"publico": True}, self.cuenta("dani@lunapy.test"))

    def test_16c_solved_exercises_with_code(self):
        ta = self.perfil(ANA, "ana_luna")
        tb = self.perfil(BEA, "bea")
        rev = self.call("GET", "estado", token=tb)[1]["revision"]
        datos = {"version": 1,
                 "activities": {"m1-build": {"completed": True, "firstTry": True, "completedAt": 2000},
                                "var-build": {"completed": True, "firstTry": False, "completedAt": 3000},
                                "exp-build": {"completed": False},
                                "m1-predict": {"completed": True, "completedAt": 1000}},
                 "drafts": {"m1-build": "print('hola')", "var-build": "x = 1\nprint(x)", "exp-build": "a medias"}}
        self.assertEqual(self.call("PUT", "estado", {"revision_base": rev, "datos": datos}, tb)[0], 200)
        status, body = self.call("GET", "u/bea/ejercicios", token=ta)
        self.assertEqual(status, 200, body)
        # Solo los superados con código, lo más reciente primero
        self.assertEqual([(e["id"], e["a_la_primera"], e["codigo"]) for e in body["ejercicios"]],
                         [("var-build", False, "x = 1\nprint(x)"), ("m1-build", True, "print('hola')")])
        # Perfil privado: no se ve (la misma respuesta que si no existiera)
        self.call("PUT", "perfil", {"publico": False}, tb)
        self.assertEqual(self.call("GET", "u/bea/ejercicios", token=ta)[0], 404)
        self.assertEqual(self.call("GET", "u/bea/ejercicios", token=tb)[0], 200)  # ella sí
        self.call("PUT", "perfil", {"publico": True}, tb)
        self.assertEqual(self.call("GET", "u/bea/ejercicios")[0], 401)

    def test_17_deleting_account_removes_social_data(self):
        ta = self.perfil(ANA, "ana_luna")
        tc = self.perfil(CARLA, "carla")
        self.call("POST", "seguir", {"usuario": "carla"}, ta)
        self.assertEqual(self.call("POST", "cuenta/borrar", {"contrasena": CLAVE}, tc)[0], 200)
        del self.tokens[CARLA]
        self.assertNotIn("carla", [x["usuario"] for x in self.call("GET", "siguiendo", token=ta)[1]["lista"]])
        self.assertEqual(self.call("GET", "u/carla", token=ta)[0], 404)
        # El nombre de usuario queda libre
        self.assertEqual(self.call("PUT", "perfil", {"usuario": "carla"}, self.cuenta(CARLA))[0], 200)


if __name__ == "__main__":
    unittest.main()
