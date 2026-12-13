// q(tema, pregunta, correcta, [3 distractores], explicación). La posición de la correcta se reparte según el índice.
const banco = [];
function q(tema, pregunta, correcta, falsas, explicacion) {
  const posicion = (banco.length * 5 + Math.floor(banco.length / 4)) % 4;
  const opciones = falsas.slice();
  opciones.splice(posicion, 0, correcta);
  banco.push({ tema, pregunta, opciones, correcta: posicion, explicacion });
}

// ── 1 · Hadoop y su ecosistema ──
q(0, "¿Qué es Apache Hadoop?", "Un framework open source para procesar grandes datos de forma distribuida en un clúster con modelos de programación sencillos", ["Una base de datos relacional con SQL estándar", "Un lenguaje de programación para análisis estadístico", "Un sistema operativo para servidores"], "Hadoop es un proyecto open source que aglutina herramientas para procesamiento distribuido sobre clústeres.");
q(0, "¿Cuáles son los cuatro módulos básicos de Hadoop?", "Common, HDFS, YARN y MapReduce", ["Hive, HBase, Pig y Sqoop", "NameNode, DataNode, Metastore y Driver", "Map, Shuffle, Reduce y Combiner"], "Hive, HBase, Pig... son ecosistema; los módulos núcleo son Common, HDFS, YARN y MapReduce.");
q(0, "¿Cómo trata Hadoop los fallos de hardware?", "Como la regla, no como la excepción: replica datos y se recupera automáticamente", ["Como una excepción rara que obliga a parar el clúster", "Los evita usando solo hardware de alta gama", "Los ignora: el administrador restaura copias a mano"], "Hadoop asume que el fallo es lo normal y por eso es tolerante a fallos y confiable.");
q(0, "Si se necesita más potencia de cálculo en Hadoop, ¿qué se hace?", "Añadir más nodos al clúster (escalado horizontal)", ["Comprar un único servidor más potente (escalado vertical)", "Reducir el factor de replicación a 1", "Convertir los ficheros a un formato comprimido"], "Hadoop escala horizontalmente: más nodos, más capacidad y más cómputo.");
q(0, "¿Cuál es la función de YARN?", "Planificar tareas y gestionar los recursos del clúster", ["Almacenar los ficheros en bloques", "Traducir HiveQL a SQL estándar", "Transferir datos entre Hadoop y bases relacionales"], "YARN es el marco de planificación de tareas y gestión de recursos.");
q(0, "¿Qué permite hacer Hive?", "Consultar datos de HDFS con un lenguaje similar a SQL (HiveQL)", ["Almacenar tablas NoSQL de miles de millones de filas", "Coordinar la configuración de aplicaciones distribuidas", "Monitorizar e instalar Hadoop"], "Hive ofrece un frontal tipo base de datos sobre HDFS sin necesidad de programar en Java.");
q(0, "¿Qué es HBase?", "Una base de datos NoSQL distribuida orientada a columnas sobre HDFS", ["Un motor de consultas SQL por lotes", "Un servicio de recolección de logs", "Un gestor de recursos del clúster"], "HBase está pensada para tablas enormes (miles de millones de filas) sobre Hadoop.");
q(0, "¿Para qué sirve Sqoop?", "Transferir grandes volúmenes de datos entre Hadoop y bases de datos relacionales", ["Recolectar ficheros de log en streaming", "Coordinar servicios distribuidos", "Compilar código Pig Latin"], "Sqoop = importar/exportar entre RDBMS y Hadoop.");
q(0, "¿Qué herramienta se usa para recolectar y mover logs o datos de redes sociales hacia Hadoop en streaming?", "Flume", ["Sqoop", "Ambari", "ZooKeeper"], "Flume es el servicio distribuido para agregar y mover grandes cantidades de datos (logs, Twitter...).");
q(0, "Pig es...", "Un lenguaje de alto nivel (Pig Latin) que se compila a trabajos MapReduce", ["Un sistema de ficheros distribuido", "Una base de datos columnar", "Una herramienta de monitorización"], "Pig es en realidad un compilador que genera comandos MapReduce a partir de Pig Latin.");
q(0, "¿Qué función tiene ZooKeeper?", "Mantener configuración, coordinación y aprovisionamiento de aplicaciones distribuidas", ["Almacenar bloques de datos", "Ejecutar consultas SQL", "Importar tablas desde MySQL"], "ZooKeeper coordina servicios distribuidos; no es exclusivo de Hadoop.");
q(0, "¿Qué diferencia a Spark de MapReduce?", "Trabaja principalmente en memoria, lo que lo hace más rápido, y puede funcionar sin Hadoop", ["Solo puede usarse sobre HDFS", "Escribe todos los resultados intermedios en disco", "No admite procesamiento distribuido"], "Spark procesa en memoria en lugar de disco y puede ser autónomo.");
q(0, "¿Para qué se usa Ambari?", "Instalar, configurar, mantener y monitorizar un clúster Hadoop", ["Escribir trabajos MapReduce en Python", "Transferir datos desde bases relacionales", "Definir tablas externas"], "Ambari es la herramienta de administración y monitorización de Hadoop.");
q(0, "¿Qué problema de los sistemas de ficheros distribuidos clásicos resuelve HDFS?", "Que los datos no están donde se calcula y hay que copiarlos por la red de un nodo a otro", ["Que no permiten guardar más de un fichero", "Que no tienen estructura de carpetas", "Que no pueden usarse con Linux"], "HDFS reparte los datos y acerca el cálculo a ellos, evitando mover grandes volúmenes por la red.");
q(0, "¿Cuál NO es una característica de Hadoop?", "Ser una base de datos relacional transaccional", ["Ser escalable", "Ser tolerante a fallos", "Ser portable a distintos hardware y sistemas operativos"], "Hadoop es confiable, tolerante a fallos, escalable y portable; no es un RDBMS transaccional.");

// ── 2 · HDFS: bloques, replicación y nodos ──
q(1, "¿Qué tamaño de bloque tiene HDFS por defecto?", "128 MB", ["64 KB", "4 MB", "1 GB"], "El tamaño por defecto de un bloque HDFS es 128 MB, pensado para ficheros grandes.");
q(1, "¿Cuál es el factor de replicación por defecto?", "3", ["1", "2", "5"], "Por defecto cada bloque se replica en 3 nodos distintos (en el laboratorio pseudo-distribuido se pone 1).");
q(1, "Un fichero de 700 MB con bloques de 128 MB se divide en...", "6 bloques", ["5 bloques", "7 bloques", "128 bloques"], "5 bloques completos (640 MB) + uno de 60 MB = 6 bloques.");
q(1, "Un fichero de 600 MB (5 bloques de 128 MB) con replicación 3 genera en el clúster...", "15 bloques", ["5 bloques", "3 bloques", "10 bloques"], "5 bloques × 3 réplicas = 15 bloques repartidos por los nodos.");
q(1, "Un fichero de 1 MB en HDFS ocupa...", "Un bloque lógico, pero solo 1 MB de espacio real en disco", ["128 MB de disco", "Medio bloque", "Ningún bloque, se guarda en el NameNode"], "Un fichero pequeño usa un bloque lógico pero solo el espacio que necesita en disco.");
q(1, "¿Qué significa que HDFS sea WORM?", "Write Once, Read Many: se escribe una vez y se lee muchas veces", ["Write Often, Read Mostly", "Write Only, Remove Many", "Work On Remote Machines"], "Los ficheros son inmutables: solo se puede añadir contenido (append) o borrarlos, no modificarlos.");
q(1, "¿Qué se puede hacer con un fichero ya escrito en HDFS?", "Añadirle contenido (append) o eliminarlo, pero no modificarlo", ["Editar cualquier byte libremente", "Solo leerlo, nunca borrarlo", "Modificar solo su primera línea"], "HDFS es append-only: no se modifican los datos existentes.");
q(1, "¿Qué es preferible para HDFS?", "Millones de ficheros de 100 MB", ["Billones de ficheros de 1 MB", "Ficheros de pocos KB", "Un único fichero de 1 KB"], "HDFS rinde mal con ficheros pequeños; funciona mejor con muchos ficheros grandes.");
q(1, "¿Qué almacena el NameNode?", "Los metadatos: espacio de nombres, ficheros, bloques y su mapeo", ["Los bloques de datos reales", "Solo los logs de YARN", "Las tablas de Hive"], "El NameNode (uno por clúster, maestro) gestiona metadatos, no los datos.");
q(1, "¿Qué almacena un DataNode?", "Los bloques de datos de los ficheros", ["Los metadatos del sistema de ficheros", "El fsimage", "El metastore de Hive"], "Los DataNode (esclavos/workers) guardan, crean, borran y replican bloques según indica el NameNode.");
q(1, "¿Cuántos NameNode hay por clúster en la arquitectura clásica del curso?", "Uno", ["Uno por DataNode", "Tres, como la replicación", "Ninguno: es opcional"], "Solo hay un NameNode, el nodo maestro; DataNodes hay varios.");
q(1, "¿Es el Secondary NameNode una copia de seguridad activa que sustituye al NameNode si falla?", "No: su función es realizar checkpoints de los metadatos", ["Sí, toma el control automáticamente", "Sí, pero solo en pseudo-distribuido", "No existe en HDFS"], "El Secondary NameNode NO es un NameNode de respaldo; combina fsimage y edits.");
q(1, "¿Qué compromiso implica aumentar el factor de replicación?", "Menos movimiento de datos entre nodos, pero menos espacio útil de almacenamiento", ["Más espacio útil y menos tolerancia a fallos", "Ficheros más pequeños", "Mayor tamaño de bloque"], "Más copias = más disponibilidad local de datos pero se consume más espacio.");
q(1, "¿Cómo conoce el NameNode dónde están las réplicas de los bloques?", "A través de los informes de bloques que envían los DataNodes", ["Están guardadas permanentemente dentro del fsimage", "Las consulta a ZooKeeper", "Las lee del fichero VERSION"], "La ubicación actual de las réplicas se reconstruye con los block reports de los DataNodes.");
q(1, "En el DataNode, ¿qué contienen los ficheros blk_XXXX y blk_XXXX_N.meta?", "Los datos del bloque y sus metadatos (checksums), respectivamente", ["Dos copias idénticas del bloque", "El fsimage y los edits", "El log de YARN y el de Hive"], "Cada bloque en disco son dos ficheros con el mismo BLOCK_ID: uno con los datos y otro con metadatos.");

// ── 3 · Metadatos y administración de HDFS ──
q(2, "¿Qué es el fsimage?", "Una instantánea de los metadatos del sistema de ficheros en un momento dado", ["El registro de operaciones recientes", "Una copia de los bloques de datos", "El fichero de configuración del NameNode"], "fsimage = fotografía del sistema de ficheros en el último checkpoint.");
q(2, "¿Qué es el edits log?", "El registro de las operaciones realizadas sobre HDFS desde el último fsimage", ["Una copia comprimida de los datos", "El listado de DataNodes vivos", "La configuración de replicación"], "Cada modificación (crear, borrar, renombrar) se anota en edits en lugar de reescribir todo el fsimage.");
q(2, "¿Por qué no se actualiza el fsimage en cada operación?", "Porque reescribir continuamente toda la imagen sería muy costoso", ["Porque el fsimage es de solo lectura por seguridad", "Porque los edits no existen", "Porque el NameNode no guarda metadatos"], "Por eso los cambios se registran en edits y se consolidan periódicamente.");
q(2, "Estado actual de HDFS = ...", "fsimage + operaciones posteriores de edits", ["fsimage − edits", "Solo el último edits", "Solo el fsimage"], "Al arrancar, el NameNode carga el fsimage y reaplica los edits posteriores.");
q(2, "¿Qué es un checkpoint?", "Combinar fsimage y edits para generar un nuevo fsimage actualizado", ["Hacer una copia de los bloques de datos", "Reiniciar los DataNodes", "Borrar los logs antiguos de YARN"], "El Secondary NameNode (o saveNamespace) realiza el merge y genera un nuevo fsimage.");
q(2, "¿Qué hace el NameNode al reiniciarse?", "Carga en memoria el último fsimage y aplica los edits pendientes", ["Formatea el sistema de ficheros", "Pide los datos completos a los DataNodes", "Elimina el fsimage"], "Si no hubiera checkpoints, el histórico de edits a reprocesar crecería sin límite.");
q(2, "¿Qué contiene el fichero edits_inprogress_NNN?", "Los cambios actuales que todavía no se han cerrado en un segmento de edits", ["La imagen completa del sistema de ficheros", "Un snapshot de un directorio", "Los bloques huérfanos"], "Es el segmento de edits en curso; los cerrados llevan rango de transacciones (edits_0000...1-0000...3).");
q(2, "Los números en los nombres de edits_0000000000000000004-0000000000000000011 son...", "Identificadores de transacción (transaction IDs), no fechas", ["Fechas en formato Unix", "Tamaños en bytes", "Números de bloque"], "Representan el rango de transacciones que contiene el segmento.");
q(2, "¿Qué secuencia de comandos fuerza un checkpoint manual?", "hdfs dfsadmin -safemode enter → hdfs dfsadmin -saveNamespace → hdfs dfsadmin -safemode leave", ["hdfs namenode -format → start-dfs.sh", "hdfs fsck / → hdfs dfs -rm", "hdfs dfs -createSnapshot → -deleteSnapshot"], "Se entra en modo seguro (mantenimiento), se guarda el namespace y se sale.");
q(2, "¿Qué implica el modo seguro (safe mode)?", "El clúster entra en mantenimiento: no se permiten modificaciones", ["Se cifran todos los bloques", "Se borran las réplicas sobrantes", "Se desactivan los DataNodes para siempre"], "Con safemode ON HDFS queda en solo lectura/mantenimiento.");
q(2, "¿Qué muestra hdfs dfsadmin -report?", "Capacidad, uso, bloques infrarreplicados/corruptos y DataNodes vivos", ["El contenido de un fichero", "El código fuente de un job", "Las tablas de Hive"], "Es el informe de estado del sistema HDFS.");
q(2, "¿Para qué sirve hdfs fsck / ?", "Comprobar el estado/salud del sistema de ficheros (bloques corruptos, perdidos, infrarreplicados)", ["Formatear el NameNode", "Copiar ficheros locales a HDFS", "Lanzar un job MapReduce"], "fsck reporta HEALTHY o los problemas; con -files -blocks -locations detalla bloques y nodos.");
q(2, "¿Qué opciones de fsck dan los bloques y los nodos donde está un fichero?", "hdfs fsck /ruta -files -blocks -locations", ["hdfs fsck /ruta -format", "hdfs fsck /ruta -report", "hdfs fsck /ruta -safemode"], "Es la opción para localizar los bloques físicamente.");
q(2, "¿Qué hay que hacer ANTES de crear un snapshot de un directorio?", "Habilitarlo con hdfs dfsadmin -allowSnapshot <dir>", ["Poner HDFS en modo seguro", "Formatear el NameNode", "Subir el directorio a Hive"], "Después se crea con hdfs dfs -createSnapshot <dir> <nombre>.");
q(2, "Se borró /datos4/f1.txt pero existía el snapshot s1. ¿Cómo se recupera?", "Copiándolo desde /datos4/.snapshot/s1/f1.txt al directorio original", ["Ejecutando hdfs namenode -format", "Reiniciando el DataNode", "No se puede recuperar"], "Los snapshots conservan el estado del directorio; se recupera con hdfs dfs -cp.");

// ── 4 · Comandos HDFS e instalación ──
q(3, "¿Qué comando lista el contenido de la raíz de HDFS?", "hdfs dfs -ls /", ["hdfs dfs -list /", "hdfs ls /", "hadoop dir /"], "hdfs dfs ofrece comandos similares a Linux: -ls, -mkdir, -cat, -rm, -cp...");
q(3, "¿Qué comando sube un fichero local a HDFS?", "hdfs dfs -put /tmp/prueba.txt /datos", ["hdfs dfs -get /tmp/prueba.txt /datos", "hdfs dfs -cat /tmp/prueba.txt", "hdfs dfs -mv /datos /tmp"], "-put (o -copyFromLocal) sube; -get (o -copyToLocal) baja.");
q(3, "¿Qué comando muestra el contenido de un fichero de HDFS?", "hdfs dfs -cat /datos/prueba.txt", ["hdfs dfs -ls /datos/prueba.txt", "hdfs dfs -open /datos/prueba.txt", "hdfs dfs -show /datos/prueba.txt"], "-cat imprime el contenido, igual que en Linux.");
q(3, "¿Cómo se crea un directorio en HDFS?", "hdfs dfs -mkdir /datos", ["hdfs dfs -mk /datos", "hdfs dfs -touchz /datos", "hdfs dfs -newdir /datos"], "-mkdir (con -p para crear toda la ruta).");
q(3, "¿Qué hace hdfs dfs -rm /practicas/prueba.txt?", "Borra el fichero de HDFS", ["Lo mueve a /tmp", "Lo copia al sistema local", "Lo renombra"], "Respondería «Deleted /practicas/prueba.txt»; -rm -r para directorios.");
q(3, "¿Qué comando copia un fichero dentro de HDFS?", "hdfs dfs -cp", ["hdfs dfs -put", "hdfs dfs -get", "hdfs dfs -setrep"], "-cp copia entre rutas HDFS; -put y -get cruzan entre local y HDFS.");
q(3, "¿Qué comando formatea el sistema de ficheros del NameNode antes del primer arranque?", "hdfs namenode -format", ["hdfs dfsadmin -format", "start-dfs.sh -format", "hdfs fsck -format"], "Crea la estructura (current/, VERSION, fsimage) en dfs.namenode.name.dir.");
q(3, "¿Qué script arranca los procesos de HDFS?", "start-dfs.sh", ["start-yarn.sh", "start-hive.sh", "hdfs-start.sh"], "start-dfs.sh arranca NameNode, DataNode y SecondaryNameNode; start-yarn.sh arranca YARN.");
q(3, "Tras start-dfs.sh, ¿qué procesos debe mostrar jps?", "NameNode, DataNode y SecondaryNameNode", ["ResourceManager y NodeManager", "Metastore y HiveServer", "Driver y Executor"], "ResourceManager y NodeManager aparecen después de start-yarn.sh.");
q(3, "¿Qué propiedad de core-site.xml define el sistema de ficheros por defecto?", "fs.defaultFS = hdfs://nodo1:9000", ["dfs.replication = 1", "mapreduce.framework.name = yarn", "dfs.datanode.data.dir = /datos"], "Se pone el nombre del nodo, no localhost, para que funcione en un clúster real.");
q(3, "¿En qué fichero se define dfs.replication y los directorios del NameNode/DataNode?", "hdfs-site.xml", ["core-site.xml", "mapred-site.xml", "yarn-site.xml"], "dfs.replication, dfs.namenode.name.dir y dfs.datanode.data.dir van en hdfs-site.xml.");
q(3, "¿Por qué se pone dfs.replication = 1 en la instalación pseudo-distribuida?", "Porque solo hay un nodo y no hay dónde guardar más réplicas", ["Porque 1 es el valor por defecto de Hadoop", "Para que los bloques sean más grandes", "Porque YARN lo exige"], "Con un único DataNode solo se puede mantener una copia.");
q(3, "¿Por qué se configura SSH sin contraseña (ssh-keygen + authorized_keys) incluso con un solo nodo?", "Porque los scripts de arranque de Hadoop se conectan por SSH a los nodos", ["Para cifrar los bloques de HDFS", "Para que Hive acceda a Derby", "Para descargar el software de Hadoop"], "Los scripts start-dfs.sh/start-yarn.sh usan SSH; hay que copiar la clave pública al resto de nodos.");
q(3, "¿En qué puerto está la web de administración del NameNode en Hadoop 3.x (versión del curso)?", "9870", ["50070", "8088", "9000"], "9870 en Hadoop 3 (50070 en Hadoop 2). 8088 es la web de YARN; 9000 es el RPC de HDFS en el laboratorio.");
q(3, "¿Qué variables de entorno se configuran en ~/.bashrc para trabajar con Hadoop?", "JAVA_HOME, HADOOP_HOME y el PATH con bin y sbin", ["HIVE_URL y HDFS_PORT", "NAMENODE_HOME únicamente", "SPARK_HOME y KAFKA_HOME"], "Permiten ejecutar hadoop, hdfs, start-dfs.sh... desde cualquier directorio.");

// ── 5 · YARN y MapReduce ──
q(4, "¿Cuáles son las fases de un trabajo MapReduce?", "Map, Shuffle & Sort y Reduce", ["Load, Transform y Store", "Extract, Transform y Load", "Read, Write y Commit"], "Map produce pares clave-valor; el shuffle agrupa y ordena por clave; Reduce agrega.");
q(4, "¿Qué produce la función Map?", "Pares clave-valor intermedios", ["El resultado final agregado", "Bloques de HDFS", "Tablas de Hive"], "En wordcount el map emite (palabra, 1) por cada palabra.");
q(4, "¿Qué recibe cada llamada a Reduce?", "Una clave y la lista de todos los valores asociados a ella", ["Un único valor aleatorio", "Todos los datos del fichero", "Solo las claves, sin valores"], "El shuffle agrupa por clave antes de llegar al reducer.");
q(4, "¿Qué hay en el directorio de salida de un job MapReduce correcto?", "Un fichero _SUCCESS vacío y ficheros part-r-0000N con el resultado", ["Solo un fichero salida.txt", "El código fuente del job", "Los bloques originales"], "_SUCCESS indica éxito; part-r-00000 es la salida del reducer (con map-only: part-m-...).");
q(4, "¿Qué requisito tiene el directorio de salida de un job?", "No debe existir previamente y se crea en HDFS", ["Debe existir y estar vacío", "Debe estar en el disco local", "Debe llamarse output"], "Si ya existe, el job falla para no sobrescribir resultados.");
q(4, "¿Qué ejecuta un wordcount de ejemplo?", "hadoop jar hadoop-mapreduce-examples-X.jar wordcount <entrada> <salida>", ["hdfs dfs -wordcount <entrada>", "yarn wordcount <entrada>", "hive -e wordcount"], "Con hadoop jar sin argumento adicional se listan los programas del jar (grep, pi, sort, wordcount...).");
q(4, "¿Qué propiedad hace que MapReduce se ejecute sobre YARN?", "mapreduce.framework.name = yarn (en mapred-site.xml)", ["dfs.replication = yarn", "fs.defaultFS = yarn", "hive.execution.engine = yarn"], "Se define en mapred-site.xml; el resto de configuración YARN va en yarn-site.xml.");
q(4, "¿Qué hace el ResourceManager?", "Gestiona y asigna los recursos del clúster a las aplicaciones", ["Almacena bloques de datos", "Guarda el metastore de Hive", "Hace los checkpoints de metadatos"], "Es el maestro de YARN; los NodeManager ejecutan los contenedores en cada nodo.");
q(4, "¿Qué hace un NodeManager?", "Ejecuta y supervisa los contenedores de un nodo", ["Gestiona el espacio de nombres de HDFS", "Planifica todo el clúster", "Traduce HiveQL"], "Un NodeManager por nodo de trabajo, informa al ResourceManager.");
q(4, "Tras start-yarn.sh, ¿qué dos procesos nuevos aparecen en jps?", "ResourceManager y NodeManager", ["NameNode y DataNode", "HiveServer y Metastore", "JobTracker y TaskTracker"], "Junto con los de HDFS son 5 procesos más Jps en pseudo-distribuido.");
q(4, "¿Dónde está la interfaz web del ResourceManager?", "En el puerto 8088", ["En el 9870", "En el 3306", "En el 22"], "http://nodo1:8088 muestra aplicaciones y nodos; el puerto RPC del RM es el 8032.");
q(4, "¿Qué propiedad de yarn-site.xml habilita el shuffle para MapReduce?", "yarn.nodemanager.aux-services = mapreduce_shuffle", ["yarn.shuffle.enable = true", "mapreduce.map.memory = shuffle", "yarn.resourcemanager.hostname = shuffle"], "Se acompaña de la clase org.apache.hadoop.mapred.ShuffleHandler.");
q(4, "¿Qué comando lista las aplicaciones YARN en ejecución y cuál mata una?", "yarn application -list y yarn application -kill <id>", ["yarn jobs -show y yarn jobs -stop", "hdfs yarn -list y hdfs yarn -kill", "yarn node -list y yarn node -kill"], "También: yarn application -status <id>, yarn node -list, yarn applicationattempt -list, yarn container -list.");
q(4, "¿Qué solución se usa ante el error 143 de memoria virtual al matar un contenedor?", "Poner yarn.nodemanager.vmem-check-enabled = false en yarn-site.xml", ["Aumentar dfs.replication", "Formatear el NameNode", "Borrar el fsimage"], "Desactiva la comprobación de límite de memoria virtual de los contenedores.");
q(4, "¿Qué es Hadoop Streaming?", "Poder usar cualquier ejecutable/script (cut, uniq, Python...) como mapper y reducer", ["Procesamiento en tiempo real en memoria", "Un formato de fichero columnar", "Un servicio para recoger logs"], "Ejemplo: hadoop jar hadoop-streaming-X.jar -input ... -output ... -mapper 'cut -f 2 -d ,' -reducer 'uniq'.");
q(4, "¿Cómo se ejecuta un job streaming solo con mapper (sin reducer)?", "Con -D mapred.reduce.tasks=0: cada mapper escribe su propio fichero de salida", ["Con -noreducer, que produce un único fichero", "Es imposible en MapReduce", "Con -combiner uniq"], "Un fichero de 200 MB ocupa 2 bloques → 2 mappers → 2 ficheros part-.");
q(4, "¿De qué depende el número de mappers de un job?", "De los splits de entrada (en general, uno por bloque HDFS)", ["Del número de columnas", "Del factor de replicación", "De la RAM del cliente"], "Un fichero de 200 MB = 2 bloques de 128 MB → 2 mappers.");
q(4, "En el mapper/reducer en Python de wordcount, ¿por qué el reducer puede contar sumando mientras la palabra no cambia?", "Porque el shuffle le entrega las líneas ordenadas por clave", ["Porque Python ordena la entrada automáticamente", "Porque HDFS ordena los bloques", "Porque usa un combiner obligatoriamente"], "El reducer detecta el cambio de palabra (last_word != cur_word) y entonces imprime el total acumulado.");

// ── 6 · Hive ──
q(5, "¿Qué es Hive?", "Una capa tipo almacén de datos que permite consultar HDFS con HiveQL (similar a SQL), sin programar Java", ["Un sistema de ficheros distribuido", "Un gestor de recursos como YARN", "Un servicio de recogida de logs"], "Hive actúa de frontal sobre HDFS y traduce HiveQL a trabajos MapReduce (o Tez/Spark).");
q(5, "¿Qué almacena el Metastore de Hive?", "Los metadatos de Hive: bases de datos, tablas, columnas y ubicaciones", ["Los datos de las tablas", "Los bloques de HDFS", "El histórico de jobs YARN"], "Los datos van en HDFS; el esquema, en el Metastore.");
q(5, "¿Qué base de datos usa el Metastore en la configuración embebida del curso?", "Derby", ["MongoDB", "HBase", "Redis"], "schematool -dbType derby -initSchema crea el esquema (metastore_db).");
q(5, "¿Cuáles son los tres modos de despliegue del Metastore?", "Embebido, local y remoto", ["Maestro, esclavo y réplica", "Interno, externo y mixto", "Batch, streaming y tiempo real"], "Embebido (Derby en la misma JVM), local (BD externa por JDBC) y remoto (servicio Metastore independiente).");
q(5, "¿Dónde guarda Hive por defecto los datos de las tablas internas?", "En HDFS, en /user/hive/warehouse", ["En /tmp del disco local", "En el Metastore", "En /datos/namenode"], "Cada base de datos crea un directorio nombre.db dentro del warehouse.");
q(5, "¿Qué hace schematool -dbType derby -initSchema?", "Inicializa el esquema del Metastore en Derby", ["Crea una tabla de ejemplo", "Formatea HDFS", "Arranca el cliente Hive"], "Es un paso de instalación previo al primer uso de hive.");
q(5, "¿Cuántos bits tiene un BIGINT en Hive?", "64 bits", ["8 bits", "16 bits", "32 bits"], "TINYINT 8, SMALLINT 16, INT 32, BIGINT 64; FLOAT 32 y DOUBLE 64 en coma flotante.");
q(5, "¿Cuáles son los tipos complejos de Hive?", "ARRAY, MAP y STRUCT", ["TINYINT, INT y BIGINT", "STRING, BOOLEAN y TIMESTAMP", "LIST, SET y TUPLE"], "ARRAY: elementos del mismo tipo; MAP: pares clave-valor; STRUCT: campos con nombre y tipos distintos.");
q(5, "Al hacer DROP TABLE de una tabla INTERNA (managed)...", "Se borran sus metadatos y también sus datos en HDFS", ["Solo se borran los metadatos", "Solo se borran los datos", "No se borra nada"], "En la práctica: drop de la interna elimina el directorio; la externa conserva los datos.");
q(5, "Al hacer DROP TABLE de una tabla EXTERNA...", "Se borran solo los metadatos; los datos permanecen en su LOCATION", ["Se borran los datos y los metadatos", "Se borran solo los datos", "Falla: no se puede borrar"], "Por eso las externas son seguras para datos compartidos.");
q(5, "¿Cómo se declara una tabla externa?", "CREATE EXTERNAL TABLE ... LOCATION '/ruta/en/hdfs'", ["CREATE TABLE ... AS EXTERNAL", "CREATE REMOTE TABLE ... PATH", "ALTER TABLE ... SET EXTERNAL"], "Los datos quedan en la ruta indicada, no en el warehouse.");
q(5, "¿Qué hace ROW FORMAT DELIMITED FIELDS TERMINATED BY ','?", "Indica que los campos del fichero de texto están separados por comas", ["Define la clave primaria", "Comprime la tabla", "Particiona la tabla por coma"], "Para tablas con ARRAY/MAP también se usan COLLECTION ITEMS TERMINATED BY y MAP KEYS TERMINATED BY.");
q(5, "¿Diferencia entre LOAD DATA LOCAL INPATH y LOAD DATA INPATH?", "LOCAL lee un fichero del sistema de ficheros local; sin LOCAL, la ruta es de HDFS", ["LOCAL carga solo ficheros pequeños", "Sin LOCAL se carga desde Internet", "No hay diferencia"], "Ejemplo: LOAD DATA LOCAL INPATH '/tmp/f.csv' INTO TABLE t; OVERWRITE sustituye los datos existentes.");
q(5, "¿Qué efecto tiene OVERWRITE en LOAD DATA ... OVERWRITE INTO TABLE?", "Reemplaza los datos existentes de la tabla en lugar de añadir", ["Duplica los datos", "Borra la definición de la tabla", "Cambia el formato de columnas"], "Útil en scripts para no duplicar datos al re-ejecutar.");
q(5, "¿Qué hace hive -e \"SELECT * FROM ventas.pedidos;\"?", "Ejecuta la consulta desde la terminal Linux sin entrar en la consola de Hive", ["Ejecuta un fichero de instrucciones", "Abre Beeline", "Exporta la tabla a HDFS"], "-e ejecuta una instrucción; -f ejecuta un fichero .hql; -S silencia mensajes informativos.");
q(5, "¿Qué opción de hive ejecuta un fichero de instrucciones HiveQL?", "hive -f fichero.hql", ["hive -e fichero.hql", "hive -S fichero.hql", "hive -r fichero.hql"], "-f = file; -e = execute; -S = silent.");
q(5, "¿Cuál es el orden correcto de cláusulas en un SELECT de Hive?", "SELECT ... FROM ... WHERE ... GROUP BY ... HAVING ... ORDER BY ... LIMIT", ["SELECT ... WHERE ... FROM ... GROUP BY ... LIMIT", "FROM ... SELECT ... HAVING ... WHERE", "SELECT ... GROUP BY ... WHERE ... HAVING"], "WHERE filtra filas antes de agrupar; HAVING filtra grupos después.");
q(5, "Para obtener los 10 países con más registros, ¿qué consulta es correcta?", "SELECT country, count(*) AS total FROM t GROUP BY country ORDER BY total DESC LIMIT 10;", ["SELECT country FROM t LIMIT 10 GROUP BY country;", "SELECT TOP 10 country FROM t;", "SELECT country, count(*) FROM t WHERE total > 10;"], "Agrupar, contar, ordenar descendente y limitar.");
q(5, "¿Qué hace INSERT OVERWRITE LOCAL DIRECTORY '/tmp/datos' ... SELECT ...?", "Exporta el resultado de la consulta a ficheros en un directorio local", ["Inserta filas en una tabla de HDFS", "Borra el directorio /tmp/datos y no escribe nada", "Crea una vista"], "Se usó para sacar el resultado a un fichero (00000_0) e importarlo en Excel.");
q(5, "Dentro de un SELECT, ¿qué diferencia hay entre ORDER BY y SORT BY?", "ORDER BY ordena globalmente (un solo reducer); SORT BY ordena dentro de cada reducer", ["Son idénticos", "SORT BY ordena globalmente; ORDER BY solo por reducer", "ORDER BY solo vale con LIMIT"], "CLUSTER BY = DISTRIBUTE BY + SORT BY sobre la misma columna.");
q(5, "¿Qué ocurre al hacer un INSERT en Hive-on-MR?", "Se lanza un trabajo MapReduce", ["Se escribe directamente en el NameNode", "Solo se actualiza el Metastore", "No se ejecuta nada"], "Los INSERT y consultas con agregación lanzan MR (o Tez/Spark); SELECT * simple lee el fichero directamente.");
q(5, "¿Cuál es un ejemplo de comando DDL en Hive?", "CREATE TABLE", ["LOAD DATA", "INSERT INTO", "DELETE FROM"], "DDL define estructuras (CREATE/DROP/ALTER/USE); DML manipula datos (LOAD, INSERT, UPDATE, DELETE, MERGE).");
q(5, "¿Qué JOIN se usa para obtener todas las filas de la tabla izquierda aunque no tengan correspondencia?", "LEFT OUTER JOIN", ["INNER JOIN", "CROSS JOIN", "SELF JOIN"], "El LEFT OUTER JOIN devuelve nulos en las columnas de la derecha sin coincidencia.");

const preguntasVicent = banco;

const nombresTemas = {
  0: "1 · Hadoop y su ecosistema",
  1: "2 · HDFS: bloques, replicación y nodos",
  2: "3 · Metadatos y administración de HDFS",
  3: "4 · Comandos HDFS e instalación",
  4: "5 · YARN y MapReduce",
  5: "6 · Hive"
};

const filtroTema = document.getElementById("filtro-tema");
const progreso = document.getElementById("progreso-test");
const temaPregunta = document.getElementById("tema-pregunta");
const preguntaTexto = document.getElementById("pregunta-test");
const opcionesContenedor = document.getElementById("opciones-test");
const feedback = document.getElementById("feedback-test");
const puntuacion = document.getElementById("puntuacion-test");
const botonAnterior = document.getElementById("anterior-test");
const botonComprobar = document.getElementById("comprobar-test");
const botonSiguiente = document.getElementById("siguiente-test");
const botonReiniciar = document.getElementById("reiniciar-test");
const formulario = document.getElementById("formulario-test");

let posicionActual = 0;
let preguntasVisibles = preguntasVicent.map((_, indice) => indice);
const respuestas = Array(preguntasVicent.length).fill(null);
const comprobadas = Array(preguntasVicent.length).fill(false);

function actualizarPuntuacion() {
  const aciertos = respuestas.reduce(
    (total, respuesta, indice) => total + (comprobadas[indice] && respuesta === preguntasVicent[indice].correcta ? 1 : 0),
    0
  );
  const respondidas = comprobadas.filter(Boolean).length;
  const pendientes = preguntasVicent.length - respondidas;

  if (respondidas === preguntasVicent.length) {
    puntuacion.textContent = `Resultado final: ${aciertos}/${preguntasVicent.length} aciertos.`;
    return;
  }

  puntuacion.textContent = `${aciertos} ${aciertos === 1 ? "acierto" : "aciertos"} · ${respondidas}/${preguntasVicent.length} comprobadas · ${pendientes} pendientes`;
}

function mostrarPregunta() {
  const indice = preguntasVisibles[posicionActual];
  const pregunta = preguntasVicent[indice];
  const comprobada = comprobadas[indice];

  progreso.textContent = `Pregunta ${posicionActual + 1} de ${preguntasVisibles.length}`;
  temaPregunta.textContent = nombresTemas[pregunta.tema];
  preguntaTexto.textContent = `${indice + 1}. ${pregunta.pregunta}`;
  opcionesContenedor.replaceChildren();

  pregunta.opciones.forEach((texto, opcionIndice) => {
    const etiqueta = document.createElement("label");
    etiqueta.className = "quiz__option";
    if (comprobada && opcionIndice === pregunta.correcta) etiqueta.classList.add("is-correct");
    if (comprobada && respuestas[indice] === opcionIndice && opcionIndice !== pregunta.correcta) etiqueta.classList.add("is-incorrect");

    const entrada = document.createElement("input");
    entrada.type = "radio";
    entrada.name = "respuesta-test";
    entrada.value = String(opcionIndice);
    entrada.checked = respuestas[indice] === opcionIndice;
    entrada.disabled = comprobada;
    entrada.addEventListener("change", () => {
      respuestas[indice] = opcionIndice;
      botonComprobar.disabled = false;
      feedback.className = "quiz__feedback";
      feedback.textContent = "Pulsa Comprobar para ver la corrección.";
    });

    const contenido = document.createElement("span");
    contenido.textContent = `${String.fromCharCode(65 + opcionIndice)}. ${texto}`;

    etiqueta.append(entrada, contenido);
    opcionesContenedor.append(etiqueta);
  });

  feedback.className = "quiz__feedback";
  if (comprobada) {
    const correcta = respuestas[indice] === pregunta.correcta;
    feedback.classList.add(correcta ? "is-correct" : "is-incorrect");
    feedback.textContent = correcta
      ? `Correcto. ${pregunta.explicacion}`
      : `Incorrecto. La respuesta correcta es «${pregunta.opciones[pregunta.correcta]}». ${pregunta.explicacion}`;
  } else {
    feedback.textContent = respuestas[indice] === null
      ? "Elige una opción antes de comprobar."
      : "Pulsa Comprobar para ver la corrección.";
  }

  botonAnterior.disabled = posicionActual === 0;
  botonSiguiente.disabled = posicionActual === preguntasVisibles.length - 1;
  botonComprobar.disabled = comprobada || respuestas[indice] === null;
  actualizarPuntuacion();
}

filtroTema.addEventListener("change", () => {
  preguntasVisibles = filtroTema.value === "todos"
    ? preguntasVicent.map((_, indice) => indice)
    : preguntasVicent.map((_, indice) => indice).filter((indice) => preguntasVicent[indice].tema === Number(filtroTema.value));
  posicionActual = 0;
  mostrarPregunta();
});

botonAnterior.addEventListener("click", () => {
  if (posicionActual > 0) {
    posicionActual -= 1;
    mostrarPregunta();
  }
});

botonSiguiente.addEventListener("click", () => {
  if (posicionActual < preguntasVisibles.length - 1) {
    posicionActual += 1;
    mostrarPregunta();
  }
});

botonComprobar.addEventListener("click", () => {
  const indice = preguntasVisibles[posicionActual];
  if (respuestas[indice] === null || comprobadas[indice]) return;
  comprobadas[indice] = true;
  mostrarPregunta();
});

botonReiniciar.addEventListener("click", () => {
  respuestas.fill(null);
  comprobadas.fill(false);
  filtroTema.value = "todos";
  preguntasVisibles = preguntasVicent.map((_, indice) => indice);
  posicionActual = 0;
  mostrarPregunta();
});

formulario.addEventListener("submit", (evento) => evento.preventDefault());

mostrarPregunta();
