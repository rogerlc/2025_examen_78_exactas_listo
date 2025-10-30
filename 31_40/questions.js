const preguntas = [
  {
    question: "What are the kinds of permissions under Linux?",
    question_es: "¿Cuáles son los tipos de permisos en Linux?",
    options: [
      "Read: users may read the files or list the directory",
      "Create: users may create new files and directories",
      "Append: users may append text to the file",
      "Execute: users may run the file or lookup a specific file within a directory",
      "Write: users may write to the file of new files to the directory"    
    ],
    correct: [
      "Read: users may read the files or list the directory",
      "Execute: users may run the file or lookup a specific file within a directory",
      "Write: users may write to the file of new files to the directory"    
    ],
    explanation: "Linux supports Read, Write, and Execute permissions. 'Create' and 'Append' are not standard permission types."
  },
  {
    question: "What is suid bit used for?",
    question_es: "¿Para qué se usa el bit SUID?",
    options: [
      "To allow running bash scripts with permissions of the user owning the script",
      "To prevent the change of file ownership",
      "To prevent execution of files owned by other users in shared folders",
      "To allow running applications with permissions of the user owning the file"
    ],
    correct: "To allow running applications with permissions of the user owning the file",
    explanation: "The SUID bit allows users to run an executable with the permissions of the file's owner."
  },
  {
    question: "What do you do if your system is SLOW?",
    question_es: "¿Qué hacer si el sistema está LENTO?",
    options: [
      "Check if it's network related with sar",
      "Check I/O stats with iostat",
      "Run dstat -t to check if it's related to disk or network.",
      "Check with top for anything unusual"
    ],
    correct: [
      "Check if it's network related with sar",
      "Check I/O stats with iostat",
      "Run dstat -t to check if it's related to disk or network.",
      "Check with top for anything unusual"
    ],
    explanation: "All options help diagnose a slow system by checking different subsystems."
  },
  {
    question: "What utility is used to display open ports on local machine?",
    question_es: "¿Qué utilidad se usa para mostrar los puertos abiertos en la máquina local?",
    options: ["netcat", "iptables", "netstat", "Isports"],
    correct: "netstat",
    explanation: "netstat shows open ports and network connections."
  },
  {
    question: "What utility is used to open TCP/UDP connections, send and receive data, or listen on ports?",
    question_es: "¿Qué utilidad se usa para abrir conexiones TCP/UDP, enviar y recibir datos, o escuchar en puertos?",
    options: ["netcat", "iptables", "netstat", "Isports"],
    correct: "netcat",
    explanation: "Netcat allows opening connections, sending/receiving data, and listening on ports."
  },
  {
    question: "What modern command replaces netstat to view open ports and connections?",
    question_es: "¿Qué comando moderno reemplaza netstat para ver puertos abiertos y conexiones?",
    options: ["netcat", "iptables", "netstat", "Isports"],
    correct: "iptables",
    explanation: "iptables can display network connections and is the modern replacement for netstat in Linux."
  },
  {
    question: "Which runlevels will typically lock you out of the system after reboot when set as default?",
    question_es: "¿Qué niveles de ejecución te bloquearían del sistema tras reiniciar si se establecen como predeterminado?",
    options: ["5", "6", "2", "3"],
    correct: "6",
    explanation: "Runlevel 6 reboots the system continuously, making it inaccessible."
  },
  {
    question: "Which runlevel shuts down the system if set as the default?",    
    question_es: "¿Qué nivel de ejecución apaga el sistema si se establece como predeterminado?",
    options: ["5", "0", "2", "3"],
    correct: "0",
    explanation: "Runlevel 0 shuts down the system."
  },
  {
    question: "Which of the following runlevels allows multi-user access in text mode?",
    question_es: "¿Qué nivel de ejecución permite acceso multiusuario en modo texto?",
    options: ["5", "6", "2", "3"],
    correct: "3",
    explanation: "Runlevel 3 allows multi-user access in text mode."
  },
  {
    question: "What is the typical runlevel for a graphical environment in Linux?",
    question_es: "¿Cuál es el nivel de ejecución típico para un entorno gráfico en Linux?",
    options: ["5", "6", "2", "3"],
    correct: "5",
    explanation: "Runlevel 5 is typically used for graphical environments."
  },
  {
    question: "Select all valid sha-bang's:",
    question_es: "Selecciona todos los sha-bang válidos:",
    options: [
      "#!/bin/env bash",
      "#!/usr/bin/env python",
      "#!/bin/rm",
      "#!/bin/cp"
    ],
    correct: ["#!/bin/env bash", "#!/usr/bin/env python"],
    explanation: "Correct Answers: #!/bin/env bash and #!/usr/bin/env python are valid. Others are invalid."
  },
  {
    question: "What command(s) will show contents of archive file:",
    question_es: "¿Qué comando(s) muestran el contenido de un archivo de archivo?",
    options: [
      "Jmtar archive.tar.gz",
      "tar -tf archive.tar.gz",
      "tar --show -f archive.tar.gz",
      "tar--sf archive.tar.gz"
    ],
    correct: "tar -tf archive.tar.gz",
    explanation: "Correct: tar -tf archive.tar.gz. Other commands are invalid."
  },
  {
    question: "What would the permissions be after running command 'chmod 754 file'?",
    question_es: "¿Cuáles serían los permisos después de ejecutar 'chmod 754 file'?",
    options: ["-rwxr-xr--", "-r-xr-xr--", "-rwxrwxrw-", "-rwxr--r--"],      
    correct: "-rwxr-xr--",
    explanation: "rwx=7, r-x=5, r--=4. So chmod 754 gives -rwxr-xr--"
  },
  {
    question: "What command(s) will add a route to network 10.0.0.0/8 via network interface wlp2s0?",
    question_es: "¿Qué comando(s) agregarán una ruta a la red 10.0.0.0/8 a través de la interfaz wlp2s0?",
    options: [
      "route add-net 10.0.0.0 netmask 255.0.0.0 dev wlp2s0",
      "route set-network 10.0.0.0/8 -gateway wlp2s0",
      "ip route add 10.0.0.0/8 dev wlp2s0",
      "ip address add 10.0.0.0/8 dev wlp2s0"
    ],
    correct: ["route add-net 10.0.0.0 netmask 255.0.0.0 dev wlp2s0", "ip route add 10.0.0.0/8 dev wlp2s0"],
    explanation: "Use ip route or route add-net. Other commands are invalid."
  },
  {
    question: "What command(s) will overwrite target file without prompting:",
    question_es: "¿Qué comando(s) sobrescriben el archivo de destino sin preguntar?",
    options: [
      "cp -i source_file target_file",
      "cp source_file target_file",
      "mv source_file target_file",
      "mv -f source_file target_file"
    ],
    correct: ["cp source_file target_file", "mv -f source_file target_file"],
    explanation: "cp and mv with -f overwrite without prompting; -i and plain mv prompt or do not force overwrite."
  }
];
