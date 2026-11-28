import java.io.*;
import java.lang.reflect.*;
import java.net.*;

/**
 * Ayudante del motor de Java de LunaPy (se compila en el navegador al arrancar).
 * Compila con ECJ y ejecuta main sin cerrar la maquina virtual (no hay System.exit),
 * cada programa con su propio cargador de clases y con limite de tiempo (ver tick()).
 */
public class Ejecutor {
  public static String compilar(String fuente, String destino) {
    StringWriter err = new StringWriter();
    PrintWriter pw = new PrintWriter(err);
    org.eclipse.jdt.internal.compiler.batch.Main m =
      new org.eclipse.jdt.internal.compiler.batch.Main(pw, pw, false, null, null);
    boolean ok = m.compile(new String[] { "-8", "-g", "-nowarn", "-cp", "/files/lunapy/", "-d", destino, fuente });
    pw.flush();
    return ok ? "" : err.toString();
  }

  /** Error (no Exception) para que un catch (Exception e) del programa no lo atrape. */
  public static class TiempoAgotado extends Error {
    public TiempoAgotado() { super("TIMEOUT"); }
  }

  private static final String SEP = String.valueOf((char) 0);

  private static volatile long limite = Long.MAX_VALUE;

  /**
   * El motor inserta Ejecutor.tick() en la condicion de cada bucle del programa.
   * La maquina virtual comparte hilo con la pagina: sin esto, un bucle infinito la congelaria.
   */
  public static boolean tick() {
    if (System.currentTimeMillis() > limite) throw new TiempoAgotado();
    return true;
  }

  /** Devuelve: salida + separador (caracter 0) + error ("" si no hay; "TIMEOUT" si se ha cortado). */
  public static String ejecutar(String dir, String entrada, int limiteMs) {
    PrintStream outOrig = System.out, errOrig = System.err;
    InputStream inOrig = System.in;
    ByteArrayOutputStream buf = new ByteArrayOutputStream();
    String error = "";
    try {
      PrintStream ps = new PrintStream(buf, true, "UTF-8");
      System.setOut(ps); System.setErr(ps);
      System.setIn(new ByteArrayInputStream(entrada.getBytes("UTF-8")));
      URLClassLoader cl = new URLClassLoader(new URL[] { new File(dir).toURI().toURL() }, Ejecutor.class.getClassLoader());
      Method main = cl.loadClass("Main").getMethod("main", String[].class);
      limite = System.currentTimeMillis() + limiteMs;
      main.invoke(null, (Object) new String[0]);
    } catch (InvocationTargetException e) {
      Throwable t = e.getCause();
      if (t instanceof TiempoAgotado) {
        error = "TIMEOUT";
      } else {
        StringWriter sw = new StringWriter();
        t.printStackTrace(new PrintWriter(sw));
        error = sw.toString();
      }
    } catch (ClassNotFoundException e) {
      error = "NO_MAIN";
    } catch (NoSuchMethodException e) {
      error = "NO_MAIN_METHOD";
    } catch (Throwable t) {
      error = t.toString();
    } finally {
      limite = Long.MAX_VALUE;
      System.out.flush();
      System.setOut(outOrig); System.setErr(errOrig); System.setIn(inOrig);
    }
    try { return buf.toString("UTF-8") + SEP + error; } catch (Exception e) { return SEP + e; }
  }
}
