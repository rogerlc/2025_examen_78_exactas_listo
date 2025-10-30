const preguntas = [
  {
    question: "71/78: Which of the following represents the correct boot order of the Linux boot sequence?",
    translation: "¿Cuál de las siguientes representa el orden correcto de arranque del sistema Linux?",
    options: [
      "None of the above",
      "BIOS, Boot Sector (w/ the Boot Loader), Kernel, Initial RAM Disk, and Device Initialization",
      "BIOS, kernel, boot loader, init, login",
      "Boot loader, BIOS, init, device initialization, mount file systems, login"
    ],
    correct: ["BIOS, Boot Sector (w/ the Boot Loader), Kernel, Initial RAM Disk, and Device Initialization"],
    explanation: "El orden típico de arranque es: BIOS → Boot Sector (con Boot Loader) → Kernel → Initial RAM Disk → Inicialización de dispositivos."
  },
  {
    question: "72/78: What command will find all files having word keyword in their contents:",
    translation: "¿Qué comando encontrará todos los archivos que contengan la palabra 'keyword' en su contenido?",
    options: [
      "locate -f keyword",
      "grep -r keyword/",
      "search/-pattern keyword",
      "find/-name keyword -type f"
    ],
    correct: ["grep -r keyword/"],
    explanation: "'grep -r' busca recursivamente dentro del contenido de los archivos."
  },
  {
    question: "73/78: What is the purpose of a boot loader?",
    translation: "¿Cuál es el propósito de un cargador de arranque (boot loader)?",
    options: [
      "to send the signal from the power button to the motherboard.",
      "non of the above.",
      "to load data and programs which are then executed from RAM.",
      "to recompile Linux kernel on system power on."
    ],
    correct: ["to load data and programs which are then executed from RAM."],
    explanation: "El boot loader carga el kernel y los programas iniciales en memoria durante el arranque."
  },
  {
    question: "74/78: What are basic elements or components of Linux?",
    translation: "¿Cuáles son los elementos o componentes básicos de Linux?",
    options: [
      "Shell: It is an environment in which we can run our commands, shell scripts, and programs. It is an interface between user and kernel that hides all complexities of functions of the kernel from the user. It is used to execute commands.",
      "Hardware: It is physical hardware that includes items such as a mouse, keyboard, display, CPU, etc.",
      "System Library: These are special functions or programs with the help of which application programs or system utilities can access features of the kernel without any requirement of code. It is simply used to implement the functionality of the OS.",
      "Kernel: It is considered a core or main part of Linux and is generally responsible for all major activities of OS such as process management, device management, etc.",
      "System Utility: These are utility programs that are responsible to perform specialized and individual-level tasks. They are considered more liable and allow users to manage the computer."
    ],
    correct: [
      "Shell: It is an environment in which we can run our commands, shell scripts, and programs. It is an interface between user and kernel that hides all complexities of functions of the kernel from the user. It is used to execute commands.",
      "Hardware: It is physical hardware that includes items such as a mouse, keyboard, display, CPU, etc.",
      "System Library: These are special functions or programs with the help of which application programs or system utilities can access features of the kernel without any requirement of code. It is simply used to implement the functionality of the OS.",
      "Kernel: It is considered a core or main part of Linux and is generally responsible for all major activities of OS such as process management, device management, etc.",
      "System Utility: These are utility programs that are responsible to perform specialized and individual-level tasks. They are considered more liable and allow users to manage the computer."
    ],
    explanation: "Estos cinco componentes forman la arquitectura básica de Linux."
  },
  {
    question: "75/78: Which operations can yum be used for?",
    translation: "¿Para qué operaciones puede usarse yum?",
    options: [
      "Software package installation",
      "System kernel upgrades",
      "Software package dependency management"
    ],
    correct: [
      "Software package installation",
      "System kernel upgrades",
      "Software package dependency management"
    ],
    explanation: "Yum puede instalar paquetes, gestionar dependencias y actualizar kernels del sistema."
  },
  {
    question: "76/78: A file has a mode of 755. If you don't own this file and isn't a member of the group that owns the file, what can you do with it?",
    translation: "Un archivo tiene modo 755. Si no eres el propietario ni miembro del grupo que posee el archivo, ¿qué puedes hacer con él?",
    options: [
      "change the group that owns the file",
      "open the file, make changes, and save the file",
      "change ownership of the file",
      "can execute the file"
    ],
    correct: ["can execute the file"],
    explanation: "Con permisos 755, 'others' pueden ejecutar el archivo, pero no modificarlo ni cambiar dueño."
  },
  {
    question: "77/78: Administrator wanted to enable port 443/tcp immediately and permanently in default zone. He issued the following command, but it turned out after restart that port was not enabled. What command did he forget to run additionally? $ sudo firewall-cmd --add-port=443/tcp",
    translation: "El administrador quiso habilitar el puerto 443/tcp de forma inmediata y permanente en la zona por defecto. Ejecutó el comando indicado, pero después del reinicio el puerto no quedó habilitado. ¿Qué comando olvidó ejecutar adicionalmente?",
    options: [
      "$ sudo firewall-cmd activate default",
      "$ sudo firewall-cmd --permanent --add-port=443/tcp",
      "$ sudo firewall-cmd save",
      "$ sudo filrewall-cmd --permanent"
    ],
    correct: ["$ sudo firewall-cmd --permanent --add-port=443/tcp"],
    explanation: "Para que el puerto permanezca tras reinicio hay que usar --permanent y luego recargar."
  },
  {
    question: "78/78: Choose correct reasons of impossibility to write file to disk in Linux (3 answers)",
    translation: "Elige las razones correctas de la imposibilidad de escribir un archivo en el disco en Linux (3 respuestas)",
    options: [
      "not enough inodes",
      "not enough files",
      "not enough free space",
      "not enough permissions"
    ],
    correct: ["not enough inodes", "not enough free space", "not enough permissions"],
    explanation: "Escritura falla si faltan inodos, no hay espacio libre o faltan permisos."
  }
];
