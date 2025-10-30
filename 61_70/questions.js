const questions = [
  {
    question: "61/78: What is the purpose of a PID file?",
    translation: "¿Cuál es el propósito de un archivo PID?",
    options: [
      "Stores child processes' IDs to be used by systemd",
      "Contains the process ID of a given program",
      "Used by systemd to trace parent process"
    ],
    correct: ["Contains the process ID of a given program"],
    explanation: "Contiene el ID del proceso de un programa dado. Este archivo ayuda a otros procesos o scripts a identificar si un servicio está corriendo."
  },
  {
    question: "62/78: What command(s) will show all listening ports alongside with services names?",
    translation: "¿Qué comando(s) mostrarán todos los puertos en escucha junto con los nombres de los servicios?",
    options: [
      "$ sudo ps-a-net",
      "$ sudo netstat -tulnap",
      "OS netstat-tulnap",
      "$ netstat -as"
    ],
    correct: ["$ sudo netstat -tulnap"],
    explanation: "El comando correcto es `sudo netstat -tulnap`. Muestra todos los puertos escuchando junto con nombres de servicios y PID."
  },
  {
    question: "63/78: How to check exit code of previously executed command in console?",
    translation: "¿Cómo verificar el código de salida del comando ejecutado previamente en la consola?",
    options: [
      "echo $exitcode",
      "echo $?",
      "echo $#",
      "echo $code"
    ],
    correct: ["echo $?"],
    explanation: "`echo $?` imprime el código de salida del último comando ejecutado."
  },
  {
    question: "64/78: How to update wget package?",
    translation: "¿Cómo actualizar el paquete wget?",
    options: [
      "yum check-update wget",
      "yum update",
      "yum update wget",
      "yum provides wget"
    ],
    correct: ["yum update wget"],
    explanation: "`yum update wget` actualiza específicamente el paquete wget."
  },
  {
    question: "65/78: What command(s) will show MX records for epam.com?",
    translation: "¿Qué comando(s) mostrarán los registros MX para epam.com?",
    options: [
      "dig @8.8.8.8 -t MX epam.com",
      "nslookup epam.com",
      "nslookup -querytype=MX epam.com",
      "dig @MX epam.com"
    ],
    correct: ["dig @8.8.8.8 -t MX epam.com", "nslookup -querytype=MX epam.com"],
    explanation: "Ambos son correctos: `dig @8.8.8.8 -t MX epam.com` y `nslookup -querytype=MX epam.com` muestran los registros MX."
  },
  {
    question: "66/78: How to start a daemon in Linux? Let's say this is httpd.",
    translation: "¿Cómo iniciar un daemon en Linux? Supongamos que es httpd.",
    options: [
      "systemctl httpd start",
      "service httpd start",
      "daemon httpd start",
      "systemctl start httpd"
    ],
    correct: ["service httpd start", "systemctl start httpd"],
    explanation: "Formas válidas: `service httpd start` (antiguo) y `systemctl start httpd` (systemd)."
  },
  {
    question: "67/78: What is a \"proc\" filesystem?",
    translation: "¿Qué es un sistema de archivos \"proc\"?",
    options: [
      "The proc filesystem is a pseudo-filesystem which provides an interface to application and user utililties",
      "The proc filesystem is a pseudo-filesystem which provides an interface to kernel data structures.",
      "The proc filesystem is an ext3 filesystem which contains kernel configuration files."
    ],
    correct: ["The proc filesystem is a pseudo-filesystem which provides an interface to kernel data structures."],
    explanation: "/proc es un sistema de archivos virtual que provee interfaz a estructuras de datos del kernel."
  },
  {
    question: "68/78: What is the definition of OS kernel?",
    translation: "¿Cuál es la definición del kernel del sistema operativo?",
    options: [
      "a collection of software tools that automates the process of installing, upgrading, configuring, and removing computer programs for a computer's operating system in a consistent manner.",
      "computer program designed to interpret a sequence of lines of text which may be entered by a user, read from a file or another kind of data stream.",
      "small program that starts booting sequence. This small program's only job is to load other data and programs which are then executed from RAM.",
      "a computer program that is the core of a computer's operating system, with complete control over everything in the system."
    ],
    correct: ["a computer program that is the core of a computer's operating system, with complete control over everything in the system."],
    explanation: "El kernel es el núcleo del sistema que controla hardware y recursos."
  },
  {
    question: "69/78: How can you check the memory status?",
    translation: "¿Cómo puedes verificar el estado de la memoria?",
    options: [
      "Use memory command (.e.g, memory --display)",
      "Read /proc/meninfo file",
      "Use free command (e.g, free-g)",
      "External monitoring tools are required (e.g, Prometheus and Grafana)"
    ],
    correct: ["Use free command (e.g, free-g)"],
    explanation: "El comando `free -g` o `free` muestra el estado de la memoria."
  },
  {
    question: "70/78: Which of the following will execute \"whoami\" command under user \"test\"?",
    translation: "¿Cuál de los siguientes ejecutará el comando \"whoami\" como usuario \"test\"?",
    options: [
      "su test -c \"whoami\"",
      "Non of the above",
      "su-test -c \"whoami\"",
      "sudo -u test whoami"
    ],
    correct: ["su test -c \"whoami\"", "sudo -u test whoami"],
    explanation: "`su test -c \"whoami\"` y `sudo -u test whoami` ejecutan whoami como test."
  }
];
