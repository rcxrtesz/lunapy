import java.io.PrintWriter;
import java.io.StringWriter;

/**
 * Primer paso del motor de Java de LunaPy: se compila con ECJ como programa (cheerpjRunMain)
 * y despues compila Ejecutor.java usando ECJ como biblioteca.
 *
 * Tiene que ser minimo: con ECJ lanzado como programa dentro de CheerpJ, algunas construcciones
 * (clases anidadas, extends, super, instanceof) hacen fallar al analizador lexico. Como
 * biblioteca no pasa, asi que todo lo demas se compila desde aqui.
 */
public class Arranque {
  public static String compilar(String fuente, String destino, String classpath) {
    StringWriter err = new StringWriter();
    PrintWriter pw = new PrintWriter(err);
    org.eclipse.jdt.internal.compiler.batch.Main m =
      new org.eclipse.jdt.internal.compiler.batch.Main(pw, pw, false, null, null);
    boolean ok = m.compile(new String[] { "-8", "-g", "-nowarn", "-cp", classpath, "-d", destino, fuente });
    pw.flush();
    return ok ? "" : err.toString();
  }
}
