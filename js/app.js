// Juego bíblico "Descubre tu mensaje" - Iglesia Nueva Vida
// Los textos bíblicos son fragmentos breves de la Reina-Valera 1960.

const messages = {
  A: { kind: "PERSONAJE BÍBLICO", name: "Abraham", intro: "Abraham aprendió a confiar en Dios y a caminar por fe, aun cuando no conocía todos los detalles del camino.", ref: "Génesis 12:2", verse: "Y haré de ti una nación grande, y te bendeciré, y engrandeceré tu nombre.", reflection: "Dios llamó a Abraham a salir de lo conocido y confiar en Su promesa. La fe también nos invita a dar pasos de obediencia, creyendo que Dios puede guiarnos. Recuerda que la fe no significa tener todas las respuestas, sino dar el siguiente paso tomados de la mano de Dios. Cuando no veas con claridad el futuro, vuelve a Sus promesas y permite que Su Palabra afirme tu corazón.", question: "¿En qué área de tu vida necesitas confiar más en Dios?" },
  B: { kind: "PERSONAJE BÍBLICO", name: "Bernabé", intro: "Bernabé fue conocido por su bondad, fe y ánimo para fortalecer a otros creyentes.", ref: "Hechos 11:24", verse: "Porque era varón bueno, y lleno del Espíritu Santo y de fe.", reflection: "La vida de Bernabé nos recuerda que podemos ser de ánimo y apoyo para quienes nos rodean. Dios puede usar nuestras palabras y acciones para fortalecer a otros. Una palabra amable, una visita o una oración pueden marcar una gran diferencia. Pídele a Dios que te ayude a ser una persona que levanta, acompaña y anima a los demás, así como Bernabé lo hizo.", question: "¿A quién puedes animar o ayudar esta semana?" },
  C: { kind: "PERSONAJE BÍBLICO", name: "Caleb", intro: "Caleb mantuvo su confianza en Dios y no permitió que los obstáculos apagaran su fe.", ref: "Josué 14:12", verse: "Dame, pues, ahora este monte, del cual habló Jehová aquel día.", reflection: "Caleb nos enseña a perseverar con fe. Las dificultades no tienen que hacernos abandonar aquello que Dios nos llama a hacer. La perseverancia no consiste en confiar en nuestra propia capacidad, sino en continuar obedeciendo mientras dependemos del Señor. No permitas que el desánimo te haga olvidar las veces que Dios ya te ha ayudado.", question: "¿Qué desafío necesitas enfrentar con fe y perseverancia?" },
  D: { kind: "PERSONAJE BÍBLICO", name: "Daniel", intro: "Daniel permaneció fiel a Dios incluso cuando hacerlo implicaba enfrentar grandes dificultades.", ref: "Daniel 6:23", verse: "Ninguna lesión se halló en él, porque había confiado en su Dios.", reflection: "La fidelidad de Daniel nos anima a mantener nuestros principios y nuestra relación con Dios, sin importar la presión que venga de nuestro entorno. La fidelidad se demuestra tanto en las grandes decisiones como en las pequeñas acciones de cada día. Aunque nadie más vea tu esfuerzo, Dios conoce tu corazón; procura honrarlo con tus palabras, pensamientos y conducta.", question: "¿Cómo puedes demostrar tu fidelidad a Dios en tu vida diaria?" },
  E: { kind: "PERSONAJE BÍBLICO", name: "Ester", intro: "Ester tuvo que actuar con valentía y comprendió que su posición podía servir para ayudar a otros.", ref: "Ester 4:14", verse: "¿Y quién sabe si para esta hora has llegado al reino?", reflection: "Dios puede usar nuestra vida para bendecir a otras personas. A veces debemos actuar con valentía y hacer lo correcto, aunque no sea fácil. Tal vez Dios te permita estar en un lugar o situación donde puedas ser de ayuda para alguien. No ignores las oportunidades de hacer lo correcto: una decisión valiente, guiada por amor y sabiduría, puede bendecir muchas vidas.", question: "¿En qué situación puedes hacer el bien con valentía?" },
  F: { kind: "PERSONAJE BÍBLICO", name: "Felipe", intro: "Felipe invitó a Natanael a acercarse a Jesús y comprobar por sí mismo quién era.", ref: "Juan 1:46", verse: "Ven y ve.", reflection: "La invitación de Felipe fue sencilla: acercarse a Jesús. Nuestra fe también puede compartirse con humildad, invitando a otros a conocerlo. No necesitas tener un discurso complicado para hablar de Jesús. Puedes comenzar contando con sencillez lo que Él ha hecho en tu vida y mostrando Su amor mediante tus acciones.", question: "¿Con quién podrías compartir lo que Jesús significa para ti?" },
  G: { kind: "PERSONAJE BÍBLICO", name: "Gedeón", intro: "Dios llamó a Gedeón y le recordó que no estaba solo frente a la tarea que tenía por delante.", ref: "Jueces 6:12", verse: "Jehová está contigo, varón esforzado y valiente.", reflection: "Aunque Gedeón tenía dudas, Dios vio en él posibilidades. No dependemos solamente de nuestras fuerzas; podemos buscar la ayuda y dirección del Señor. Dios no llamó a Gedeón porque nunca sintiera temor, sino que lo animó a avanzar confiando en Su presencia. Cuando te sientas insuficiente, recuerda que puedes pedir sabiduría, valor y dirección al Señor.", question: "¿Qué temor necesitas entregar hoy a Dios?" },
  H: { kind: "LIBRO BÍBLICO", name: "Habacuc", intro: "El libro de Habacuc muestra cómo la fe puede permanecer firme aun en tiempos difíciles.", ref: "Habacuc 3:19", verse: "Jehová el Señor es mi fortaleza.", reflection: "La verdadera fortaleza no depende de que todo salga como esperamos. Podemos encontrar firmeza en Dios incluso cuando atravesamos momentos de incertidumbre. La fe no niega el dolor ni las preguntas; nos ayuda a llevarlas delante de Dios. Aunque las circunstancias cambien, puedes elegir buscar al Señor y recordar que Él es tu fortaleza.", question: "¿Qué significa para ti encontrar tu fuerza en Dios?" },
  I: { kind: "LIBRO BÍBLICO", name: "Isaías", intro: "El libro de Isaías contiene palabras de consuelo, esperanza y confianza en el cuidado de Dios.", ref: "Isaías 41:10", verse: "No temas, porque yo estoy contigo; no desmayes, porque yo soy tu Dios que te esfuerzo.", reflection: "Dios no promete que nunca tendremos dificultades, pero nos recuerda que no estamos solos. Su presencia puede sostenernos en cada etapa. Cuando el miedo o el cansancio aparezcan, vuelve a leer esta promesa y recuerda quién la pronuncia. Habla con Dios sobre lo que te preocupa y busca también el apoyo de hermanos maduros en la fe.", question: "¿Qué preocupación necesitas poner en las manos de Dios?" },
  J: { kind: "LIBRO BÍBLICO", name: "Jeremías", intro: "El libro de Jeremías nos recuerda que Dios llama a Su pueblo a volver a Él y confiar en Su propósito.", ref: "Jeremías 29:11", verse: "Porque yo sé los pensamientos que tengo acerca de vosotros, dice Jehová, pensamientos de paz, y no de mal, para daros el fin que esperáis.", reflection: "Dios conoce nuestra vida y nos invita a buscarlo con sinceridad. En medio de la espera, podemos mantener la esperanza y seguir caminando con Él. Esperar en Dios no significa quedarse sin hacer nada: significa seguir buscándolo, obedeciendo Su Palabra y confiando en Su carácter. No midas el amor de Dios solamente por lo que ocurre hoy; permanece cerca de Él en cada temporada.", question: "¿Estás confiando en los planes de Dios para tu vida?" },
  K: { kind: "TEMA BÍBLICO", name: "Koinonía (comunión)", intro: "Koinonía es una palabra griega relacionada con la comunión y la participación compartida entre creyentes.", ref: "Hechos 2:42", verse: "Y perseveraban en la doctrina de los apóstoles, en la comunión unos con otros, en el partimiento del pan y en las oraciones.", reflection: "La vida cristiana no fue pensada para vivirse en aislamiento. Aprendemos, oramos y crecemos junto a otros hermanos en la fe. La comunión cristiana se construye con paciencia, servicio, perdón y oración. Acércate a tus hermanos, participa con sinceridad y procura que tu presencia contribuya a edificar, no a dividir.", question: "¿Cómo puedes fortalecer la comunión con tu iglesia?" },
  L: { kind: "PERSONAJE BÍBLICO", name: "Lidia", intro: "Lidia escuchó el mensaje y respondió con un corazón dispuesto a recibir la Palabra.", ref: "Hechos 16:14", verse: "El Señor abrió el corazón de ella para que estuviese atenta a lo que Pablo decía.", reflection: "Escuchar la Palabra con atención es el comienzo de una vida dispuesta a obedecer a Dios. Pidamos al Señor un corazón sensible a Su enseñanza. Un corazón atento no solamente escucha un mensaje: permite que la Palabra lo examine y lo transforme. Antes de leer la Biblia, puedes pedirle al Señor que te enseñe y te ayude a poner en práctica lo aprendido.", question: "¿Estás dejando espacio para escuchar y obedecer la Palabra?" },
  M: { kind: "PERSONAJE BÍBLICO", name: "Moisés", intro: "Moisés guio al pueblo de Israel y aprendió a depender de la dirección y el poder de Dios.", ref: "Éxodo 14:14", verse: "Jehová peleará por vosotros, y vosotros estaréis tranquilos.", reflection: "Hay momentos en los que no sabemos qué hacer. Este pasaje nos anima a confiar en Dios y a no permitir que el miedo gobierne nuestras decisiones. Cuando no encuentres una salida, evita tomar decisiones dominado por la desesperación. Ora, busca consejo sabio y recuerda las enseñanzas de la Escritura; Dios puede darte paz y dirección para dar el siguiente paso.", question: "¿En qué situación necesitas descansar más en Dios?" },
  N: { kind: "PERSONAJE BÍBLICO", name: "Noé", intro: "Noé caminó con Dios y obedeció aun cuando lo que debía hacer parecía difícil de comprender.", ref: "Génesis 6:9", verse: "Noé, varón justo, era perfecto en sus generaciones; con Dios caminó Noé.", reflection: "Caminar con Dios es una decisión que se demuestra cada día. La obediencia y la fidelidad importan incluso cuando otros no comprenden nuestro camino. La obediencia cotidiana también honra a Dios: ser íntegro, cumplir tu palabra y tratar bien a los demás son maneras concretas de vivir tu fe. Pide al Señor constancia para seguir caminando con Él.", question: "¿Qué decisión puedes tomar hoy para caminar más cerca de Dios?" },
  O: { kind: "TEMA BÍBLICO", name: "Oración", intro: "La oración es una oportunidad para acercarnos a Dios, presentarle nuestras preocupaciones y agradecerle.", ref: "Filipenses 4:6", verse: "Por nada estéis afanosos, sino sean conocidas vuestras peticiones delante de Dios en toda oración y ruego, con acción de gracias.", reflection: "Dios nos invita a hablar con Él. Podemos presentarle nuestras cargas con gratitud, confiando en Su cuidado. La oración no es solamente pedir cosas; también es adorar, agradecer, confesar y aprender a depender de Dios. Separa un momento cada día para hablar con Él con sinceridad y escuchar Su Palabra.", question: "¿Qué necesitas conversar hoy con Dios en oración?" },
  P: { kind: "PERSONAJE BÍBLICO", name: "Pablo", intro: "Pablo anunció el evangelio y aprendió a encontrar contentamiento y fortaleza en Cristo.", ref: "Filipenses 4:13", verse: "Todo lo puedo en Cristo que me fortalece.", reflection: "Este versículo nos recuerda que nuestra fortaleza viene de Cristo. No significa que lograremos cualquier deseo, sino que Él puede sostenernos en las circunstancias que atravesamos. En los momentos de alegría y también en los de dificultad, Cristo puede sostenerte. Aprende a depender de Él y recuerda que la fortaleza que ofrece no siempre cambia la situación de inmediato, pero sí puede ayudarte a permanecer fiel.", question: "¿En qué situación necesitas depender de la fortaleza de Cristo?" },
  Q: { kind: "TEMA BÍBLICO", name: "Quietud delante de Dios", intro: "La quietud nos invita a detenernos y reconocer quién es Dios, en lugar de vivir dominados por la prisa.", ref: "Salmos 46:10", verse: "Estad quietos, y conoced que yo soy Dios.", reflection: "A veces necesitamos hacer silencio, dejar las distracciones y recordar que Dios sigue siendo soberano. La quietud también puede ser una expresión de confianza. Apartar un momento de quietud puede ayudarte a reconocer tus preocupaciones y entregarlas al Señor. Deja por un instante las distracciones, abre tu Biblia y recuerda que Dios merece tu confianza y reverencia.", question: "¿Qué puedes dejar a un lado para buscar a Dios con calma?" },
  R: { kind: "PERSONAJE BÍBLICO", name: "Rut", intro: "Rut mostró amor, lealtad y compromiso, y decidió acompañar a Noemí en un momento difícil.", ref: "Rut 1:16", verse: "Tu pueblo será mi pueblo, y tu Dios mi Dios.", reflection: "La historia de Rut nos habla de fidelidad y amor en medio de la incertidumbre. Nuestras decisiones pueden reflejar un compromiso sincero con Dios y con los demás. La lealtad de Rut se expresó en acciones concretas, no solamente en palabras. Pide a Dios que te enseñe a amar con paciencia, acompañar en tiempos difíciles y ser fiel en tus compromisos.", question: "¿Cómo puedes mostrar fidelidad y amor a alguien cercano?" },
  S: { kind: "PERSONAJE BÍBLICO", name: "Samuel", intro: "Samuel aprendió desde joven a escuchar la voz de Dios y responder con disposición.", ref: "1 Samuel 3:10", verse: "Habla, porque tu siervo oye.", reflection: "La disposición de Samuel nos anima a escuchar la Palabra y estar atentos a la dirección de Dios. Escuchar también implica estar dispuestos a obedecer. Escuchar a Dios requiere acercarnos a Su Palabra con humildad y disposición. No busques solamente una respuesta rápida; permite que las Escrituras formen tu carácter y orienten tus decisiones.", question: "¿Qué espacio estás dando para escuchar la Palabra de Dios?" },
  T: { kind: "PERSONAJE BÍBLICO", name: "Timoteo", intro: "Timoteo recibió ánimo para servir con fe, amor y dominio propio.", ref: "2 Timoteo 1:7", verse: "Porque no nos ha dado Dios espíritu de cobardía, sino de poder, de amor y de dominio propio.", reflection: "Dios nos llama a vivir con valentía, amor y sabiduría. No necesitamos permitir que el temor controle nuestras decisiones. El valor cristiano no es actuar sin pensar ni tratar a otros con dureza. Es vivir con confianza en Dios, amar a las personas y ejercer dominio propio aun cuando las circunstancias sean difíciles.", question: "¿En qué área necesitas actuar con más valentía y amor?" },
  U: { kind: "TEMA BÍBLICO", name: "Unidad", intro: "La unidad entre los hermanos es una bendición que fortalece la vida de la iglesia.", ref: "Salmos 133:1", verse: "¡Mirad cuán bueno y cuán delicioso es habitar los hermanos juntos en armonía!", reflection: "La unidad no significa que todos seamos iguales, sino que aprendamos a amarnos, respetarnos y servir juntos para la gloria de Dios. La unidad requiere humildad: saber escuchar, reconocer errores, perdonar y buscar la paz. Cada miembro puede aportar algo valioso cuando todos ponen sus dones al servicio de Cristo y de la iglesia.", question: "¿Qué puedes hacer para promover la unidad en tu iglesia?" },
  V: { kind: "TEMA BÍBLICO", name: "Vida en abundancia", intro: "Jesús habló de la vida que ofrece a quienes le siguen.", ref: "Juan 10:10", verse: "Yo he venido para que tengan vida, y para que la tengan en abundancia.", reflection: "La vida abundante que Jesús ofrece va más allá de las cosas materiales. Se trata de una vida reconciliada con Dios y guiada por Él. Jesús ofrece una vida con propósito, comunión con Dios y una esperanza que no depende de las posesiones. Acércate a Él, aprende de Sus enseñanzas y permite que transforme tus prioridades y tu manera de tratar a los demás.", question: "¿Qué lugar ocupa Jesús en tu vida diaria?" },
  W: { kind: "TEMA BÍBLICO", name: "Worship (adoración)", intro: "La adoración verdadera nace de un corazón sincero que busca honrar a Dios.", ref: "Juan 4:23", verse: "Los verdaderos adoradores adorarán al Padre en espíritu y en verdad.", reflection: "Adorar a Dios no se limita a cantar. También se expresa en nuestra manera de vivir, obedecer y honrarlo cada día. Puedes adorar cuando cantas, pero también cuando trabajas con honestidad, sirves con alegría y amas a tu prójimo. Que tu adoración sea sincera y se refleje en toda tu manera de vivir.", question: "¿Tu manera de vivir refleja adoración a Dios?" },
  X: { kind: "TEMA BÍBLICO", name: "eXaltar a Dios", intro: "Exaltar a Dios significa reconocer Su grandeza y animar a otros a alabar Su nombre.", ref: "Salmos 34:3", verse: "Engrandeced a Jehová conmigo, y exaltemos a una su nombre.", reflection: "La alabanza nos ayuda a recordar quién es Dios y a compartir con otros motivos para agradecerle. Exaltar a Dios también significa reconocer Su bondad delante de otros y darle el primer lugar en nuestras decisiones. Piensa en las maneras en que Él te ha sostenido y expresa tu gratitud con palabras y acciones.", question: "¿Qué motivo tienes hoy para exaltar el nombre de Dios?" },
  Y: { kind: "TEMA BÍBLICO", name: "Yugo de Jesús", intro: "Jesús invita a los cansados y cargados a acercarse a Él y aprender de Su mansedumbre.", ref: "Mateo 11:30", verse: "Porque mi yugo es fácil, y ligera mi carga.", reflection: "Jesús no nos llama a cargar solos con todo. Nos invita a aprender de Él y encontrar descanso para nuestra alma. Acercarte a Jesús no significa que nunca tendrás responsabilidades, sino que no tienes que llevar tus cargas lejos de Él. Aprende de Su humildad, recibe Su enseñanza y permite que Su paz ordene tu corazón.", question: "¿Qué carga necesitas entregar a Jesús?" },
  Z: { kind: "PERSONAJE BÍBLICO", name: "Zaqueo", intro: "Zaqueo tuvo el deseo de ver a Jesús y respondió con alegría cuando Jesús se acercó a él.", ref: "Lucas 19:5", verse: "Zaqueo, date prisa, desciende, porque hoy es necesario que pose yo en tu casa.", reflection: "Jesús conoce a las personas y las llama a acercarse a Él. Un encuentro verdadero con Cristo puede transformar nuestras prioridades y decisiones. El encuentro de Zaqueo con Jesús produjo una respuesta concreta en su vida. Acercarte a Cristo también debe impulsarte a revisar tus decisiones, reparar el daño cuando sea posible y vivir con generosidad y justicia.", question: "¿Qué cambio puede producir Jesús en tu vida hoy?" }
};

const extraMessages = {
  "A": [
    [
      "PERSONAJE BÍBLICO",
      "Ana",
      "1 Samuel 1:27",
      "Por este niño oraba.",
      "Ana llevó su tristeza y su deseo delante de Dios. Su historia nos anima a orar con sinceridad, perseverar y agradecer cuando recibimos Su ayuda.",
      "¿Qué petición necesitas presentar hoy delante de Dios?"
    ],
    [
      "PERSONAJE BÍBLICO",
      "Andrés",
      "Juan 1:41",
      "Hemos hallado al Mesías.",
      "Andrés compartió con otro la buena noticia de haber encontrado a Jesús. También nosotros podemos acercar a otros a Cristo con sencillez y amor.",
      "¿A quién puedes invitar a conocer más de Jesús?"
    ]
  ],
  "B": [
    [
      "PERSONAJE BÍBLICO",
      "Bartimeo",
      "Marcos 10:52",
      "Tu fe te ha salvado.",
      "Bartimeo clamó a Jesús y no dejó que la multitud lo silenciara. Su historia nos anima a buscar al Señor con confianza y a seguirlo con decisión.",
      "¿Qué necesitas llevar hoy a Jesús sin dejarte desanimar?"
    ],
    [
      "PERSONAJE BÍBLICO",
      "Booz",
      "Rut 2:12",
      "Bajo cuyas alas has venido a refugiarte.",
      "Booz trató a Rut con bondad y generosidad. Su ejemplo nos recuerda que podemos reflejar el cuidado de Dios mediante acciones justas y compasivas.",
      "¿Cómo puedes ser hoy una ayuda para alguien?"
    ]
  ],
  "C": [
    [
      "PERSONAJE BÍBLICO",
      "Cornelio",
      "Hechos 10:4",
      "Tus oraciones y tus limosnas.",
      "Cornelio buscaba a Dios y mostró compasión. Su historia nos anima a cultivar una fe sincera que se exprese en oración y amor práctico.",
      "¿Tu fe se refleja también en la forma en que ayudas a otros?"
    ],
    [
      "PERSONAJE BÍBLICO",
      "Cristo",
      "Juan 14:6",
      "Yo soy el camino, y la verdad, y la vida.",
      "Jesús no es solamente un ejemplo: es el Salvador y el camino para acercarnos al Padre. Conocerlo transforma nuestra manera de vivir y decidir.",
      "¿Qué lugar ocupa Jesús en tus decisiones cotidianas?"
    ]
  ],
  "D": [
    [
      "PERSONAJE BÍBLICO",
      "Débora",
      "Jueces 5:7",
      "Hasta que yo Débora me levanté.",
      "Débora respondió con valentía al llamado que tenía delante. Su historia nos anima a servir con sabiduría y disposición cuando hay una necesidad.",
      "¿Dónde puedes levantarte para hacer el bien y servir?"
    ],
    [
      "PERSONAJE BÍBLICO",
      "David",
      "Salmos 23:1",
      "Jehová es mi pastor; nada me faltará.",
      "David reconoció a Dios como su Pastor. Podemos confiar en Su dirección, buscar Su cuidado y aprender a depender de Él en cada etapa.",
      "¿En qué área necesitas dejar que Dios te guíe?"
    ]
  ],
  "E": [
    [
      "PERSONAJE BÍBLICO",
      "Elías",
      "1 Reyes 19:12",
      "Un silbo apacible y delicado.",
      "Elías descubrió que necesitaba detenerse y escuchar. En medio del cansancio, Dios también nos invita a buscarlo y recibir Su dirección con humildad.",
      "¿Estás apartando tiempo para escuchar a Dios?"
    ],
    [
      "PERSONAJE BÍBLICO",
      "Ezequiel",
      "Ezequiel 36:26",
      "Os daré corazón nuevo.",
      "Dios puede renovar el corazón y transformar nuestra manera de vivir. Acudamos a Él con sinceridad y permitamos que Su Palabra corrija nuestro camino.",
      "¿Qué actitud necesitas pedirle a Dios que transforme?"
    ]
  ],
  "F": [
    [
      "PERSONAJE BÍBLICO",
      "Fe de Abraham",
      "Romanos 4:20",
      "Se fortaleció en fe.",
      "La fe de Abraham fue afirmada al confiar en las promesas de Dios. No alimentes solamente tus dudas; recuerda lo que la Escritura enseña sobre el carácter fiel del Señor.",
      "¿Qué promesa bíblica necesitas recordar hoy?"
    ],
    [
      "TEMA BÍBLICO",
      "Fruto del Espíritu",
      "Gálatas 5:22",
      "El fruto del Espíritu es amor.",
      "El Espíritu Santo produce en nosotros un carácter que refleja a Cristo. Pidamos que el amor, la paciencia y la bondad se vean en nuestras relaciones.",
      "¿Qué fruto del Espíritu necesitas cultivar más?"
    ]
  ],
  "G": [
    [
      "PERSONAJE BÍBLICO",
      "José",
      "Génesis 50:20",
      "Dios lo encaminó a bien.",
      "José atravesó injusticias, pero no permitió que el rencor definiera su respuesta. Su historia nos anima a confiar en Dios y actuar con integridad.",
      "¿Hay alguna herida que necesitas comenzar a entregar a Dios?"
    ],
    [
      "PERSONAJE BÍBLICO",
      "Gabriel",
      "Lucas 1:37",
      "Nada hay imposible para Dios.",
      "El anuncio del ángel Gabriel recuerda el poder de Dios. Nuestra confianza no debe basarse en controlar los resultados, sino en conocer al Dios para quien nada es imposible.",
      "¿Qué situación necesitas poner bajo el poder de Dios?"
    ]
  ],
  "H": [
    [
      "PERSONAJE BÍBLICO",
      "Hageo",
      "Hageo 1:7",
      "Meditad sobre vuestros caminos.",
      "Hageo llamó al pueblo a revisar sus prioridades. También nosotros necesitamos evaluar si estamos dando a Dios el lugar que merece en nuestra vida.",
      "¿Qué prioridad necesitas ordenar para acercarte más a Dios?"
    ],
    [
      "PERSONAJE BÍBLICO",
      "Herodes (advertencia)",
      "Proverbios 16:18",
      "Antes del quebrantamiento es la soberbia.",
      "La Escritura advierte sobre el orgullo y sus consecuencias. Aprendamos a vivir con humildad, reconocer nuestros errores y dar a Dios la gloria.",
      "¿En qué situación necesitas practicar la humildad?"
    ]
  ],
  "I": [
    [
      "PERSONAJE BÍBLICO",
      "Isaac",
      "Génesis 26:24",
      "No temas, porque yo estoy contigo.",
      "Dios acompañó a Isaac en una etapa de incertidumbre. Su presencia nos anima a seguir adelante con confianza y obediencia.",
      "¿Qué temor puedes enfrentar recordando que Dios está contigo?"
    ],
    [
      "TEMA BÍBLICO",
      "Integridad",
      "Proverbios 10:9",
      "El que camina en integridad anda confiado.",
      "La integridad consiste en procurar lo correcto incluso cuando nadie nos observa. Pidamos a Dios un corazón sincero en casa, en el estudio, el trabajo y la iglesia.",
      "¿Tus decisiones privadas reflejan la fe que expresas?"
    ]
  ],
  "J": [
    [
      "PERSONAJE BÍBLICO",
      "Josué",
      "Josué 1:9",
      "Esfuérzate y sé valiente.",
      "Josué recibió el llamado a avanzar confiando en la presencia de Dios. La valentía cristiana nace de obedecer al Señor, no de creer que podemos hacerlo todo solos.",
      "¿Qué paso de obediencia necesitas dar con valentía?"
    ],
    [
      "PERSONAJE BÍBLICO",
      "Juan el Bautista",
      "Juan 3:30",
      "Es necesario que él crezca.",
      "Juan entendió que su misión era señalar a Jesús. Nuestro servicio no busca reconocimiento personal, sino que Cristo sea conocido y honrado.",
      "¿Tus acciones ayudan a que otros vean a Cristo?"
    ]
  ],
  "K": [
    [
      "TEMA BÍBLICO",
      "Kerigma (proclamación)",
      "Romanos 10:17",
      "La fe es por el oír.",
      "El mensaje del evangelio debe ser anunciado con fidelidad y amor. Podemos compartir la Palabra con respeto, claridad y una vida coherente con lo que creemos.",
      "¿Cómo puedes compartir el mensaje de Jesús esta semana?"
    ],
    [
      "PERSONAJE BÍBLICO",
      "Kezia",
      "Job 42:14",
      "Llamó el nombre de la segunda, Cesia.",
      "Kezia aparece al final de la historia de Job, en un momento de restauración. Su mención nos recuerda que la vida puede tener nuevas etapas después del sufrimiento.",
      "¿En qué área necesitas pedir a Dios esperanza para comenzar de nuevo?"
    ]
  ],
  "L": [
    [
      "PERSONAJE BÍBLICO",
      "Lucas",
      "Lucas 1:3",
      "Me ha parecido también a mí.",
      "Lucas investigó cuidadosamente para presentar un relato ordenado sobre Jesús. Su ejemplo nos anima a valorar la verdad y conocer bien la Palabra.",
      "¿Estás dedicando tiempo a conocer mejor las Escrituras?"
    ],
    [
      "PERSONAJE BÍBLICO",
      "Leví (Mateo)",
      "Marcos 2:14",
      "Sígueme. Y levantándose, le siguió.",
      "Jesús llamó a Leví y su vida tomó una nueva dirección. Cristo sigue invitándonos a seguirlo con decisión y a poner nuestra vida en Sus manos.",
      "¿Qué necesitas dejar atrás para seguir a Jesús?"
    ]
  ],
  "M": [
    [
      "PERSONAJE BÍBLICO",
      "María",
      "Lucas 1:38",
      "Hágase conmigo conforme a tu palabra.",
      "María respondió con disposición al propósito de Dios. Su ejemplo nos invita a confiar en el Señor y poner Su voluntad por encima de nuestros propios planes.",
      "¿Puedes decirle a Dios que estás dispuesto a obedecer Su Palabra?"
    ],
    [
      "PERSONAJE BÍBLICO",
      "Marta",
      "Lucas 10:42",
      "María ha escogido la buena parte.",
      "Marta nos recuerda que el servicio es valioso, pero no debe desplazar nuestra comunión con Jesús. Necesitamos equilibrar nuestras responsabilidades con tiempo para escuchar Su Palabra.",
      "¿Estás dejando que las ocupaciones te alejen de tu tiempo con Dios?"
    ]
  ],
  "N": [
    [
      "PERSONAJE BÍBLICO",
      "Nehemías",
      "Nehemías 2:20",
      "El Dios de los cielos, él nos prosperará.",
      "Nehemías oró, planificó y trabajó frente a grandes dificultades. Su ejemplo enseña que la fe también se expresa con responsabilidad, unidad y perseverancia.",
      "¿Qué tarea buena necesitas comenzar con oración y compromiso?"
    ],
    [
      "PERSONAJE BÍBLICO",
      "Natanael",
      "Juan 1:49",
      "Tú eres el Hijo de Dios.",
      "Natanael reconoció a Jesús al conocerlo. Acércate a Cristo con un corazón sincero y permite que la verdad de quién es Él transforme tu fe.",
      "¿Qué estás aprendiendo acerca de Jesús al leer los Evangelios?"
    ]
  ],
  "O": [
    [
      "TEMA BÍBLICO",
      "Obediencia",
      "Juan 14:15",
      "Si me amáis, guardad mis mandamientos.",
      "Amar a Jesús implica tomar en serio Sus enseñanzas. La obediencia no compra el amor de Dios; es una respuesta de amor y gratitud hacia Él.",
      "¿Qué enseñanza de Jesús necesitas poner en práctica?"
    ],
    [
      "TEMA BÍBLICO",
      "Ofrenda y generosidad",
      "2 Corintios 9:7",
      "Dios ama al dador alegre.",
      "La generosidad nace de un corazón agradecido, no de la presión. Podemos compartir nuestro tiempo, capacidades y recursos con alegría y responsabilidad.",
      "¿De qué manera puedes ser generoso esta semana?"
    ]
  ],
  "P": [
    [
      "PERSONAJE BÍBLICO",
      "Pedro",
      "Lucas 22:32",
      "Tú, una vez vuelto, confirma a tus hermanos.",
      "Pedro falló, pero Jesús no terminó Su obra en él. Cuando reconocemos nuestros errores, podemos volver al Señor y aprender a fortalecer a otros con humildad.",
      "¿Qué puedes aprender de tus errores para ayudar a alguien más?"
    ],
    [
      "PERSONAJE BÍBLICO",
      "Priscila",
      "Hechos 18:26",
      "Le expusieron más exactamente el camino de Dios.",
      "Priscila y Aquila ayudaron a otro creyente a comprender mejor la verdad. Podemos enseñar y aprender con humildad, paciencia y amor por la Palabra.",
      "¿A quién puedes ayudar a crecer en su conocimiento bíblico?"
    ]
  ],
  "Q": [
    [
      "TEMA BÍBLICO",
      "Quebrantamiento y arrepentimiento",
      "Salmos 51:17",
      "Al corazón contrito y humillado.",
      "Dios no busca apariencias, sino sinceridad. Reconocer nuestras faltas y volver a Él abre espacio para recibir Su corrección y caminar en una nueva dirección.",
      "¿Hay algo que necesitas confesar y cambiar delante de Dios?"
    ],
    [
      "TEMA BÍBLICO",
      "Quererse unos a otros",
      "Juan 13:34",
      "Que os améis unos a otros.",
      "Jesús enseñó que el amor entre Sus discípulos debe ser visible. Amar implica servir, perdonar, escuchar y procurar el bien del otro.",
      "¿Qué acción concreta puede demostrar tu amor por alguien hoy?"
    ]
  ],
  "R": [
    [
      "PERSONAJE BÍBLICO",
      "Rahab",
      "Josué 2:11",
      "Jehová vuestro Dios es Dios arriba.",
      "Rahab reconoció la grandeza de Dios y actuó con fe. Su historia nos recuerda que nuestro pasado no impide que respondamos al Señor con confianza.",
      "¿Qué paso de fe puedes dar sin quedarte atrapado en tu pasado?"
    ],
    [
      "PERSONAJE BÍBLICO",
      "Rebeca",
      "Génesis 24:27",
      "Guiándome Jehová en el camino.",
      "La historia de Rebeca incluye la dirección de Dios en circunstancias importantes. Busquemos Su sabiduría y aprendamos a actuar con disposición y responsabilidad.",
      "¿En qué decisión necesitas pedir dirección a Dios?"
    ]
  ],
  "S": [
    [
      "PERSONAJE BÍBLICO",
      "Salomón",
      "1 Reyes 3:9",
      "Da, pues, a tu siervo corazón entendido.",
      "Salomón pidió sabiduría para cumplir bien su responsabilidad. Antes de decidir, nosotros también podemos pedir a Dios entendimiento y aprender de Su Palabra.",
      "¿Qué decisión necesita hoy de la sabiduría de Dios?"
    ],
    [
      "PERSONAJE BÍBLICO",
      "Sansón (advertencia)",
      "Jueces 16:20",
      "Él no sabía que Jehová ya se había apartado.",
      "La historia de Sansón advierte sobre jugar con el pecado y confiar demasiado en uno mismo. Necesitamos obedecer a Dios y no descuidar nuestra vida espiritual.",
      "¿Hay algún hábito que esté debilitando tu relación con Dios?"
    ]
  ],
  "T": [
    [
      "PERSONAJE BÍBLICO",
      "Tomás",
      "Juan 20:28",
      "¡Señor mío, y Dios mío!",
      "Tomás pasó de la duda a una confesión de fe al encontrarse con Jesús resucitado. Podemos llevar nuestras preguntas a Dios y buscar respuestas en Su Palabra.",
      "¿Qué duda necesitas llevar sinceramente delante de Dios?"
    ],
    [
      "PERSONAJE BÍBLICO",
      "Tito",
      "Tito 2:7",
      "Presentándote tú en todo como ejemplo.",
      "Pablo animó a Tito a ser ejemplo en buenas obras. Nuestra conducta puede respaldar el mensaje que compartimos y mostrar el valor de una vida transformada.",
      "¿Qué ejemplo estás dando con tu manera de vivir?"
    ]
  ],
  "U": [
    [
      "TEMA BÍBLICO",
      "Un corazón limpio",
      "Salmos 51:10",
      "Crea en mí, oh Dios, un corazón limpio.",
      "David pidió a Dios una renovación interior. Podemos acercarnos al Señor con sinceridad y pedirle que limpie nuestras motivaciones y transforme nuestras actitudes.",
      "¿Qué necesitas pedirle a Dios que renueve en tu interior?"
    ],
    [
      "PERSONAJE BÍBLICO",
      "Uzías",
      "2 Crónicas 26:5",
      "Mientras buscó a Jehová, él le prosperó.",
      "La historia de Uzías recuerda la importancia de buscar a Dios y también la advertencia de no permitir que el éxito produzca orgullo. Mantengamos un corazón humilde.",
      "¿Sigues buscando a Dios tanto en los buenos tiempos como en los difíciles?"
    ]
  ],
  "V": [
    [
      "PERSONAJE BÍBLICO",
      "Victoria en Cristo",
      "1 Corintios 15:57",
      "Dios, que nos da la victoria.",
      "La esperanza cristiana está fundada en lo que Dios ha hecho por medio de Jesucristo. Aun en las luchas, podemos vivir con gratitud y esperanza en Él.",
      "¿Cómo puede la esperanza en Cristo cambiar tu manera de enfrentar hoy tus problemas?"
    ],
    [
      "PERSONAJE BÍBLICO",
      "Vasti",
      "Ester 1:12",
      "La reina Vasti no quiso venir.",
      "La historia de Vasti forma parte de un relato complejo sobre decisiones y consecuencias. Nos invita a leer con atención el contexto bíblico y reflexionar antes de juzgar a otros.",
      "¿Estás dispuesto a leer la Biblia considerando todo el contexto?"
    ]
  ],
  "W": [
    [
      "TEMA BÍBLICO",
      "Worship: adoración",
      "Romanos 12:1",
      "Presentéis vuestros cuerpos en sacrificio vivo.",
      "La adoración abarca toda nuestra vida. Honramos a Dios con nuestras decisiones, servicio, trabajo y trato hacia los demás, no solamente durante una reunión.",
      "¿Qué aspecto de tu vida puedes entregar hoy como adoración a Dios?"
    ],
    [
      "TEMA BÍBLICO",
      "Palabra (Word)",
      "Salmos 119:11",
      "En mi corazón he guardado tus dichos.",
      "Guardar la Palabra significa conocerla, recordarla y obedecerla. Llena tu mente de las Escrituras para que orienten tus decisiones y te ayuden a resistir el mal.",
      "¿Qué versículo puedes aprender y poner en práctica esta semana?"
    ]
  ],
  "X": [
    [
      "TEMA BÍBLICO",
      "eXaminar el corazón",
      "Lamentaciones 3:40",
      "Escudriñemos nuestros caminos.",
      "La Biblia nos invita a revisar nuestra conducta y volver al Señor. La reflexión sincera no busca condenarnos, sino ayudarnos a reconocer lo que debe cambiar.",
      "¿Qué aspecto de tu camino necesitas revisar delante de Dios?"
    ],
    [
      "TEMA BÍBLICO",
      "eXaltar al Señor",
      "Salmos 99:5",
      "Exaltad a Jehová nuestro Dios.",
      "Exaltar a Dios es reconocer Su santidad y darle el lugar que merece. Que nuestra alabanza se exprese también en obediencia y reverencia.",
      "¿Cómo puedes honrar a Dios con tus acciones hoy?"
    ]
  ],
  "Y": [
    [
      "PERSONAJE BÍBLICO",
      "Yacob (Jacob)",
      "Génesis 32:28",
      "No se dirá más tu nombre Jacob, sino Israel.",
      "La vida de Jacob muestra luchas, errores y cambios. Dios trabajó en su historia; también nosotros necesitamos permitir que el Señor transforme nuestro carácter.",
      "¿Qué parte de tu carácter necesitas poner en manos de Dios?"
    ],
    [
      "TEMA BÍBLICO",
      "Yugo desigual (enseñanza)",
      "2 Corintios 6:14",
      "No os unáis en yugo desigual.",
      "Este pasaje invita a considerar cómo nuestras alianzas y decisiones influyen en nuestra fidelidad a Dios. Busca consejo bíblico y sabiduría al construir relaciones importantes.",
      "¿Tus relaciones más cercanas te ayudan a crecer en la fe?"
    ]
  ],
  "Z": [
    [
      "PERSONAJE BÍBLICO",
      "Zorobabel",
      "Zacarías 4:6",
      "No con ejército, ni con fuerza.",
      "Zorobabel recibió ánimo para continuar una tarea importante. La obra de Dios no depende solamente de la fuerza humana; necesitamos Su Espíritu y perseverar con humildad.",
      "¿Qué tarea necesitas continuar dependiendo de Dios?"
    ],
    [
      "PERSONAJE BÍBLICO",
      "Zacarías",
      "Lucas 1:13",
      "Tu oración ha sido oída.",
      "Zacarías recibió una respuesta inesperada después de un tiempo de espera. Su historia nos recuerda que podemos seguir orando y confiando en Dios, aunque no sepamos cuándo llegará la respuesta.",
      "¿En qué asunto necesitas perseverar en oración?"
    ]
  ]
};

// Cinco opciones adicionales por inicial: cada letra reúne ocho resultados.extraMessages["A"].push(...[["PERSONAJE BÍBLICO", "Aarón", "Éxodo 4:14-16", "Él hablará por ti al pueblo.", "Aarón fue llamado para acompañar a Moisés. Dios también puede usar nuestras capacidades para apoyar y servir a otros.", "¿Cómo puedes apoyar a alguien en la tarea que Dios le ha dado?"], ["PERSONAJE BÍBLICO", "Abigail", "1 Samuel 25:32-33", "Bendito sea Jehová Dios de Israel, que te envió para que hoy me encontrases.", "Abigail actuó con prudencia y evitó una tragedia. La sabiduría y las palabras oportunas pueden traer paz en momentos tensos.", "¿Qué conflicto puedes ayudar a resolver con prudencia?"], ["PERSONAJE BÍBLICO", "Aquila", "Hechos 18:26", "Le expusieron más exactamente el camino de Dios.", "Aquila y Priscila ayudaron a otros a comprender mejor la Palabra. Aprender y enseñar con humildad fortalece a la iglesia.", "¿Con quién puedes compartir lo que has aprendido de la Biblia?"], ["LIBRO BÍBLICO", "Amós", "Amós 5:24", "Corra el juicio como las aguas, y la justicia como impetuoso arroyo.", "Amós recuerda que Dios desea una vida de justicia sincera, no solamente palabras religiosas. Nuestra fe debe notarse en cómo tratamos a los demás.", "¿Estás actuando con justicia y honestidad?"], ["TEMA BÍBLICO", "Amor", "1 Corintios 13:4", "El amor es sufrido, es benigno.", "El amor bíblico se demuestra con paciencia, bondad y acciones concretas. Pidamos a Dios que nuestras relaciones reflejen el carácter de Cristo.", "¿A quién necesitas tratar hoy con más paciencia y bondad?"]]);extraMessages["B"].push(...[["PERSONAJE BÍBLICO", "Balaam", "Números 22:18", "No puedo traspasar la palabra de Jehová mi Dios.", "La historia de Balaam nos recuerda que la Palabra de Dios no debe acomodarse a nuestros intereses. La obediencia requiere un corazón íntegro.", "¿Estás dispuesto a obedecer a Dios aunque no sea lo más conveniente?"], ["PERSONAJE BÍBLICO", "Bartolomé", "Juan 1:47", "He aquí un verdadero israelita, en quien no hay engaño.", "Jesús conoce nuestro interior y valora la sinceridad. Vivamos sin doblez, procurando que nuestras palabras y acciones sean coherentes.", "¿Hay alguna área en la que necesitas vivir con mayor sinceridad?"], ["PERSONAJE BÍBLICO", "Betsabé", "1 Reyes 1:17", "Tú juraste a tu sierva por Jehová tu Dios.", "Su historia forma parte de una etapa compleja de la historia de Israel. Nos invita a recordar que Dios sigue obrando en medio de historias humanas difíciles.", "¿Qué situación de tu historia necesitas poner delante de Dios?"], ["LIBRO BÍBLICO", "Berea", "Hechos 17:11", "Escudriñando cada día las Escrituras.", "Los de Berea escuchaban con disposición y examinaban las Escrituras. No aceptemos todo sin reflexión: comprobemos cada enseñanza con la Palabra.", "¿Apartas tiempo para estudiar y comprobar lo que escuchas?"], ["TEMA BÍBLICO", "Bendición", "Números 6:24", "Jehová te bendiga, y te guarde.", "La bendición de Dios incluye su cuidado y su presencia. Recibamos con gratitud y seamos también instrumentos de bien para otros.", "¿Cómo puedes ser de bendición para alguien esta semana?"]]);extraMessages["C"].push(...[["PERSONAJE BÍBLICO", "Caín", "Génesis 4:7", "A ti será su deseo, y tú te enseñorearás de él.", "Dios advirtió a Caín antes de que actuara. Esta historia nos llama a reconocer y tratar el enojo antes de que nos lleve a hacer daño.", "¿Qué sentimiento necesitas entregar a Dios antes de reaccionar?"], ["PERSONAJE BÍBLICO", "Ciro", "Isaías 45:2", "Yo iré delante de ti.", "Dios puede dirigir acontecimientos y personas para cumplir sus propósitos. Esto nos anima a confiar en su soberanía aun cuando no entendemos todo.", "¿En qué situación necesitas confiar en que Dios va delante de ti?"], ["PERSONAJE BÍBLICO", "Claudio Lisias", "Hechos 23:29", "Ningún delito digno de muerte ni de prisión tiene.", "Este episodio muestra la importancia de actuar con justicia y examinar los hechos antes de juzgar. Seamos cuidadosos y justos con los demás.", "¿Estás escuchando con justicia antes de formar una opinión?"], ["LIBRO BÍBLICO", "Colosenses", "Colosenses 3:23", "Y todo lo que hagáis, hacedlo de corazón.", "La vida cristiana alcanza también nuestras tareas cotidianas. Trabajemos con responsabilidad, como un servicio que honra al Señor.", "¿Qué tarea puedes realizar hoy con más dedicación para Dios?"], ["TEMA BÍBLICO", "Confianza", "Proverbios 3:5", "Fíate de Jehová de todo tu corazón.", "Confiar en Dios significa buscar su dirección por encima de nuestra comprensión limitada. Presentemos nuestros planes delante de Él.", "¿Qué decisión necesitas poner en las manos de Dios?"]]);extraMessages["D"].push(...[["PERSONAJE BÍBLICO", "Dámaris", "Hechos 17:34", "Creyeron; entre los cuales estaba también Dionisio y una mujer llamada Dámaris.", "Dámaris respondió al mensaje de Pablo. Cada persona debe escuchar el evangelio y responder con fe personal.", "¿Cómo estás respondiendo al mensaje de Jesús?"], ["PERSONAJE BÍBLICO", "Dorcas (Tabita)", "Hechos 9:36", "Abundaba en buenas obras y en limosnas que hacía.", "Dorcas mostró su fe ayudando a quienes tenían necesidad. El servicio práctico puede ser una expresión hermosa del amor de Cristo.", "¿Qué buena obra puedes hacer por alguien que necesita ayuda?"], ["PERSONAJE BÍBLICO", "Demas", "2 Timoteo 4:10", "Demas me ha desamparado, amando este mundo.", "La mención de Demas es una advertencia sobre los afectos que pueden apartarnos del servicio. Cuidemos nuestro amor por Cristo por encima de lo pasajero.", "¿Qué prioridad está compitiendo con tu relación con Dios?"], ["LIBRO BÍBLICO", "Deuteronomio", "Deuteronomio 6:5", "Amarás a Jehová tu Dios de todo tu corazón.", "La Palabra llama a amar a Dios con todo nuestro ser y a transmitir sus enseñanzas. La fe debe formar parte de la vida diaria y familiar.", "¿Cómo puedes poner en práctica tu amor a Dios hoy?"], ["TEMA BÍBLICO", "Discernimiento", "Filipenses 1:10", "Para que aprobéis lo mejor.", "El discernimiento nos ayuda a distinguir lo que conviene y agrada a Dios. Pidamos sabiduría para elegir bien, no solo lo que parece fácil.", "¿Qué decisión necesita más oración y sabiduría?"]]);extraMessages["E"].push(...[["PERSONAJE BÍBLICO", "Enoc", "Génesis 5:24", "Caminó, pues, Enoc con Dios.", "La vida de Enoc destaca una relación cercana con Dios. Nuestra fe se fortalece cuando caminamos con Él de manera constante.", "¿Qué hábito puede ayudarte a caminar más cerca de Dios?"], ["PERSONAJE BÍBLICO", "Epafrodito", "Filipenses 2:30", "Por la obra de Cristo estuvo próximo a la muerte.", "Epafrodito sirvió con entrega y valentía. Su ejemplo nos anima a servir con amor y compromiso, cuidando también a nuestros hermanos.", "¿De qué manera puedes servir con mayor entrega?"], ["PERSONAJE BÍBLICO", "Esdras", "Esdras 7:10", "Había preparado su corazón para inquirir la ley de Jehová.", "Esdras se dedicó a estudiar, practicar y enseñar la Palabra. Antes de compartirla, procuremos que transforme primero nuestra propia vida.", "¿Estás poniendo en práctica lo que aprendes de la Biblia?"], ["LIBRO BÍBLICO", "Efesios", "Efesios 4:32", "Antes sed benignos unos con otros.", "Dios nos llama a reflejar bondad, misericordia y perdón. Estas actitudes fortalecen la unidad y muestran el amor que hemos recibido en Cristo.", "¿A quién necesitas perdonar o tratar con más bondad?"], ["TEMA BÍBLICO", "Esperanza", "Romanos 15:13", "El Dios de esperanza os llene de todo gozo y paz.", "La esperanza cristiana nace de confiar en Dios. Aun en tiempos difíciles podemos pedirle que renueve nuestro gozo y nuestra paz.", "¿Qué promesa de Dios puede renovar tu esperanza?"]]);extraMessages["F"].push(...[["PERSONAJE BÍBLICO", "Faraón", "Éxodo 8:15", "Endureció su corazón, y no los escuchó.", "La actitud del faraón advierte sobre el peligro de resistir repetidamente la voz de Dios. Mantengamos un corazón sensible y dispuesto a obedecer.", "¿Hay algo que Dios te ha mostrado y aún estás postergando?"], ["PERSONAJE BÍBLICO", "Filemón", "Filemón 1:16", "No ya como esclavo, sino como más que esclavo, como hermano amado.", "Pablo animó a Filemón a recibir a Onésimo como hermano. El evangelio transforma nuestras relaciones y nos llama a tratar a otros con dignidad.", "¿Cómo puedes reflejar el amor fraternal en tus relaciones?"], ["PERSONAJE BÍBLICO", "Febe", "Romanos 16:1-2", "La cual es diaconisa de la iglesia en Cencrea.", "Febe fue reconocida por su servicio a la iglesia. Dios valora la disposición de quienes ayudan y sostienen a la comunidad de fe.", "¿Qué necesidad de tu iglesia puedes ayudar a atender?"], ["LIBRO BÍBLICO", "Filipenses", "Filipenses 4:6", "Por nada estéis afanosos.", "Pablo enseña a presentar nuestras peticiones a Dios con oración y gratitud. La preocupación puede llevarnos a buscar al Señor con confianza.", "¿Qué preocupación puedes convertir hoy en una oración?"], ["TEMA BÍBLICO", "Fe", "Hebreos 11:1", "Es, pues, la fe la certeza de lo que se espera.", "La fe descansa en Dios y en sus promesas, aun cuando todavía no vemos el resultado. Sigamos confiando y obedeciendo.", "¿Qué paso de fe puedes dar hoy?"]]);extraMessages["G"].push(...[["PERSONAJE BÍBLICO", "Gamaliel", "Hechos 5:38-39", "Si es de Dios, no la podréis destruir.", "Gamaliel aconsejó prudencia antes de actuar. Su intervención nos recuerda que debemos pensar con cuidado y no dejarnos llevar por impulsos.", "¿Estás tomando decisiones con calma y sabiduría?"], ["PERSONAJE BÍBLICO", "Gomer", "Oseas 3:1", "Ve, ama a una mujer amada de su compañero.", "La historia de Oseas y Gomer ilustra el amor persistente de Dios hacia su pueblo. Su gracia nos llama a volver a Él con arrepentimiento.", "¿Hay algo de lo que necesitas arrepentirte y volver a Dios?"], ["PERSONAJE BÍBLICO", "Gayo", "3 Juan 1:5", "Fielmente te conduces cuando prestas algún servicio.", "Gayo fue elogiado por su hospitalidad y fidelidad. Recibir y apoyar a otros también es una forma de servir al Señor.", "¿Cómo puedes mostrar hospitalidad y apoyo a alguien?"], ["LIBRO BÍBLICO", "Gálatas", "Gálatas 6:9", "No nos cansemos, pues, de hacer bien.", "La carta a los Gálatas anima a perseverar en hacer el bien. Aunque los resultados tarden, sigamos sembrando con fidelidad.", "¿En qué área necesitas perseverar haciendo el bien?"], ["TEMA BÍBLICO", "Gratitud", "1 Tesalonicenses 5:18", "Dad gracias en todo.", "La gratitud nos ayuda a reconocer la bondad de Dios incluso en circunstancias difíciles. No significa negar los problemas, sino recordar que Dios sigue siendo fiel.", "¿Qué tres cosas puedes agradecer hoy a Dios?"]]);extraMessages["H"].push(...[["PERSONAJE BÍBLICO", "Hulda", "2 Reyes 22:14", "Fueron a la profetisa Hulda.", "Hulda comunicó con fidelidad el mensaje que recibió. Su historia nos recuerda la importancia de escuchar y respetar la Palabra de Dios.", "¿Permites que la Palabra corrija tus decisiones?"], ["PERSONAJE BÍBLICO", "Herodes", "Mateo 2:3", "El rey Herodes se turbó, y toda Jerusalén con él.", "La reacción de Herodes ante el nacimiento de Jesús contrasta con la adoración de los sabios. Examinemos si nuestro corazón recibe a Cristo con humildad.", "¿Estás dando a Jesús el lugar que merece?"], ["PERSONAJE BÍBLICO", "Himeneo", "2 Timoteo 2:17-18", "Se desviaron de la verdad.", "La advertencia sobre Himeneo muestra que las enseñanzas deben permanecer fieles a la verdad bíblica. Estudiemos con cuidado y humildad.", "¿Compruebas las enseñanzas a la luz de las Escrituras?"], ["LIBRO BÍBLICO", "Hebreos", "Hebreos 12:1", "Corramos con paciencia la carrera que tenemos por delante.", "La vida de fe requiere perseverancia. Dejemos aquello que nos estorba y sigamos mirando a Jesús, nuestro ejemplo y Salvador.", "¿Qué peso necesitas dejar para seguir creciendo espiritualmente?"], ["TEMA BÍBLICO", "Humildad", "Santiago 4:10", "Humillaos delante del Señor, y él os exaltará.", "La humildad reconoce que necesitamos a Dios y que podemos aprender de otros. Un corazón humilde está dispuesto a escuchar y cambiar.", "¿En qué situación necesitas responder con humildad?"]]);extraMessages["I"].push(...[["PERSONAJE BÍBLICO", "Isaac", "Génesis 26:24", "No temas, porque yo estoy contigo.", "Dios reafirmó su promesa a Isaac. La fidelidad del Señor puede darnos seguridad para continuar aun cuando enfrentamos incertidumbre.", "¿Qué promesa de Dios necesitas recordar en este momento?"], ["PERSONAJE BÍBLICO", "Ismael", "Génesis 21:17", "Dios oyó la voz del muchacho.", "Dios escuchó el clamor de Ismael en el desierto. Podemos acercarnos al Señor con la certeza de que Él ve nuestras necesidades.", "¿Qué necesidad quieres presentar hoy a Dios?"], ["PERSONAJE BÍBLICO", "Irene (mención de paz)", "Romanos 15:33", "Y el Dios de paz sea con todos vosotros.", "La paz de Dios no depende solamente de que todo esté resuelto. Busquemos su presencia y procuremos ser personas que promueven la paz.", "¿Qué puedes hacer para sembrar paz en tu entorno?"], ["LIBRO BÍBLICO", "Isaías", "Isaías 40:31", "Los que esperan a Jehová tendrán nuevas fuerzas.", "Esperar en Dios no es quedarse sin hacer nada; es depender de Él mientras seguimos caminando en obediencia.", "¿Dónde necesitas renovar tus fuerzas en el Señor?"], ["TEMA BÍBLICO", "Integridad", "Proverbios 10:9", "El que camina en integridad anda confiado.", "La integridad consiste en vivir con honestidad delante de Dios y de las personas. Procuremos ser los mismos en público y en privado.", "¿Qué decisión demostraría integridad hoy?"]]);extraMessages["J"].push(...[["PERSONAJE BÍBLICO", "Job", "Job 1:21", "Jehová dio, y Jehová quitó; sea el nombre de Jehová bendito.", "Job atravesó un sufrimiento profundo y expresó su dolor delante de Dios. Su historia nos enseña a buscar al Señor aun cuando no comprendemos lo que sucede.", "¿Cómo puedes acercarte a Dios en medio de una prueba?"], ["PERSONAJE BÍBLICO", "Jetro", "Éxodo 18:17-18", "No está bien lo que haces.", "Jetro aconsejó a Moisés para que compartiera responsabilidades. Escuchar consejos sabios y trabajar en equipo también es parte de servir bien.", "¿A quién puedes pedir consejo o con quién puedes compartir una responsabilidad?"], ["PERSONAJE BÍBLICO", "Josías", "2 Reyes 23:25", "Se convirtió a Jehová de todo su corazón.", "Josías respondió a la Palabra con decisión. No basta con escuchar la Biblia: necesitamos permitir que nos lleve a cambios concretos.", "¿Qué cambio necesitas hacer después de leer la Palabra?"], ["LIBRO BÍBLICO", "Josué", "Josué 1:9", "Esfuérzate y sé valiente; no temas ni desmayes.", "Dios animó a Josué a avanzar con valentía y obediencia. El valor verdadero se apoya en la presencia de Dios.", "¿Qué paso necesitas dar confiando en que Dios está contigo?"], ["TEMA BÍBLICO", "Justicia", "Miqueas 6:8", "Hacer justicia, y amar misericordia.", "Dios llama a practicar la justicia, amar la misericordia y caminar humildemente con Él. La fe debe reflejarse en un trato correcto hacia todos.", "¿Estás tratando a los demás con justicia y misericordia?"]]);extraMessages["K"].push(...[["PERSONAJE BÍBLICO", "Keren-hapuc", "Job 42:14", "Y llamó el nombre de la tercera, Keren-hapuc.", "El nombre aparece en la restauración de la familia de Job. Su historia completa nos recuerda que Dios sostuvo a Job durante su aflicción.", "¿Qué parte de tu vida necesitas confiar al cuidado de Dios?"], ["PERSONAJE BÍBLICO", "Kis", "1 Samuel 9:1-2", "Había un varón de Benjamín, hombre valeroso, llamado Cis.", "Cis aparece en la genealogía de Saúl. Los relatos bíblicos muestran que Dios conoce a las personas y sus historias, incluso antes de que otros las conozcan.", "¿Recuerdas que tu vida y tu historia están delante de Dios?"], ["PERSONAJE BÍBLICO", "Quis (Cis)", "1 Crónicas 8:33", "Ner engendró a Cis, y Cis engendró a Saúl.", "La genealogía de Saúl nos recuerda que cada persona forma parte de una historia. Procuremos vivir hoy con fidelidad al Señor.", "¿Qué legado de fe deseas dejar a quienes vienen detrás?"], ["LIBRO BÍBLICO", "Reyes (libros)", "2 Reyes 22:13", "Grande es la ira de Jehová que se ha encendido contra nosotros.", "Los libros de Reyes narran las consecuencias de la obediencia y la desobediencia. Aprendamos de la historia y tomemos en serio la Palabra.", "¿Qué enseñanza bíblica necesitas aplicar para corregir tu camino?"], ["TEMA BÍBLICO", "Koinonía (comunión)", "Hechos 2:42", "Perseveraban en la doctrina... y en la comunión unos con otros.", "La comunión cristiana implica aprender juntos, orar, compartir y cuidarnos. La iglesia crece cuando sus miembros caminan unidos en Cristo.", "¿Cómo puedes fortalecer la comunión con tu iglesia?"]]);extraMessages["L"].push(...[["PERSONAJE BÍBLICO", "Lázaro", "Juan 11:25", "Yo soy la resurrección y la vida.", "Jesús mostró su autoridad y compasión ante la muerte de Lázaro. En Él encontramos esperanza que va más allá de nuestras circunstancias.", "¿En qué situación necesitas recordar la esperanza que hay en Jesús?"], ["PERSONAJE BÍBLICO", "Lea", "Génesis 29:31", "Vio Jehová que Lea era menospreciada.", "Dios vio el dolor de Lea. Su historia recuerda que el Señor conoce a quienes se sienten ignorados y no pasa por alto su sufrimiento.", "¿Necesitas recordar que Dios ve tu situación?"], ["PERSONAJE BÍBLICO", "Lucas", "Colosenses 4:14", "Os saluda Lucas el médico amado.", "Lucas sirvió y acompañó en la obra del evangelio. Cada don y profesión puede ponerse al servicio de Dios y de las personas.", "¿Cómo puedes usar tus capacidades para servir?"], ["LIBRO BÍBLICO", "Levítico", "Levítico 19:18", "Amarás a tu prójimo como a ti mismo.", "Levítico contiene instrucciones para la vida del pueblo de Dios. Este mandato nos recuerda que la santidad también se expresa en el amor al prójimo.", "¿Qué acción concreta mostraría amor a tu prójimo?"], ["TEMA BÍBLICO", "Luz", "Mateo 5:16", "Así alumbre vuestra luz delante de los hombres.", "Jesús nos llama a vivir de manera que nuestras buenas obras dirijan la atención hacia el Padre. Nuestra conducta puede dar testimonio del evangelio.", "¿Qué acción tuya puede reflejar hoy la luz de Cristo?"]]);extraMessages["M"].push(...[["PERSONAJE BÍBLICO", "Marta", "Lucas 10:41-42", "Marta, Marta, afanada y turbada estás con muchas cosas.", "Marta estaba ocupada con muchas tareas. Jesús le recordó la importancia de detenerse y atender lo esencial: estar con Él y escuchar su palabra.", "¿Qué actividad te está quitando tiempo para estar con Dios?"], ["PERSONAJE BÍBLICO", "María Magdalena", "Juan 20:18", "He visto al Señor.", "María Magdalena anunció con alegría que Jesús había resucitado. El encuentro con Cristo nos mueve a compartir la esperanza del evangelio.", "¿Con quién puedes compartir la esperanza de la resurrección?"], ["PERSONAJE BÍBLICO", "Moisés", "Éxodo 33:14", "Mi presencia irá contigo, y te daré descanso.", "Moisés dependió de la presencia de Dios para guiar al pueblo. Las responsabilidades se enfrentan mejor buscando primero la dirección del Señor.", "¿Estás buscando la presencia de Dios antes de actuar?"], ["LIBRO BÍBLICO", "Miqueas", "Miqueas 6:8", "Y qué pide Jehová de ti: solamente hacer justicia.", "Miqueas resume una vida que agrada a Dios: justicia, misericordia y humildad. La espiritualidad auténtica se demuestra en nuestra manera de vivir.", "¿Cuál de estas tres actitudes necesitas fortalecer?"], ["TEMA BÍBLICO", "Misericordia", "Lamentaciones 3:22-23", "Nuevas son cada mañana; grande es tu fidelidad.", "La misericordia de Dios nos sostiene y se renueva. Podemos comenzar cada día acercándonos a Él con gratitud y confianza.", "¿Cómo puedes mostrar misericordia a alguien hoy?"]]);extraMessages["N"].push(...[["PERSONAJE BÍBLICO", "Natán", "2 Samuel 12:7", "Tú eres aquel hombre.", "Natán confrontó a David con la verdad. A veces amar también significa hablar con honestidad y humildad para ayudar a alguien a corregir su camino.", "¿Puedes recibir una corrección bíblica con humildad?"], ["PERSONAJE BÍBLICO", "Nehemías", "Nehemías 2:18", "Levantémonos y edifiquemos.", "Nehemías unió oración, planificación y trabajo para reconstruir los muros. La fe también nos impulsa a actuar responsablemente ante las necesidades.", "¿Qué tarea buena puedes comenzar con oración y decisión?"], ["PERSONAJE BÍBLICO", "Noé", "Génesis 6:22", "Y lo hizo así Noé; hizo conforme a todo lo que Dios le mandó.", "Noé obedeció a Dios aun cuando la tarea parecía extraordinaria. La obediencia fiel se demuestra en acciones concretas.", "¿Qué instrucción de la Palabra necesitas obedecer?"], ["LIBRO BÍBLICO", "Nahúm", "Nahúm 1:7", "Jehová es bueno, fortaleza en el día de la angustia.", "Nahúm recuerda que Dios es refugio para quienes confían en Él y que conoce a los que le buscan.", "¿A dónde acudes cuando llega la angustia?"], ["TEMA BÍBLICO", "Nuevo nacimiento", "Juan 3:3", "El que no naciere de nuevo, no puede ver el reino de Dios.", "Jesús enseñó a Nicodemo que necesitamos una obra espiritual de Dios. La vida cristiana comienza con una transformación que viene de Él.", "¿Has hablado con Dios sobre tu necesidad de una vida transformada?"]]);extraMessages["O"].push(...[["PERSONAJE BÍBLICO", "Obadías", "1 Reyes 18:3-4", "Obadías era en gran manera temeroso de Jehová.", "Obadías mantuvo su temor de Dios en un ambiente difícil y protegió a los profetas. Podemos ser fieles aun cuando el entorno no comparte nuestra fe.", "¿Cómo puedes mantener tu fidelidad a Dios en tu entorno?"], ["PERSONAJE BÍBLICO", "Onésimo", "Filemón 1:15-16", "Para que le recibieses para siempre.", "La carta a Filemón muestra cómo el evangelio transforma relaciones y abre camino al perdón y la reconciliación.", "¿Hay una relación en la que necesitas buscar reconciliación?"], ["PERSONAJE BÍBLICO", "Oseas", "Oseas 6:6", "Misericordia quiero, y no sacrificio.", "Oseas comunicó el llamado de Dios a una relación sincera. El Señor desea un corazón que le conozca y viva en misericordia.", "¿Tu servicio a Dios nace de un corazón que le ama?"], ["LIBRO BÍBLICO", "Oseas", "Oseas 14:4", "Yo sanaré su rebelión, los amaré de pura gracia.", "El libro de Oseas muestra el amor fiel de Dios y su llamado al arrepentimiento. Siempre debemos volver al Señor con sinceridad.", "¿Qué necesitas entregar a Dios para volver a caminar con Él?"], ["TEMA BÍBLICO", "Oración", "Filipenses 4:6", "Sean conocidas vuestras peticiones delante de Dios.", "La oración nos permite presentar a Dios nuestras cargas con gratitud y confianza. No tenemos que enfrentar solos nuestras preocupaciones.", "¿Qué asunto necesitas llevar hoy en oración?"]]);extraMessages["P"].push(...[["PERSONAJE BÍBLICO", "Pablo", "2 Timoteo 4:7", "He peleado la buena batalla, he acabado la carrera.", "Pablo perseveró en su servicio a Cristo. Su ejemplo nos anima a mantener la fe y terminar con fidelidad la tarea que Dios nos encomienda.", "¿Qué te ayudará a perseverar en tu caminar con Cristo?"], ["PERSONAJE BÍBLICO", "Pedro", "Lucas 22:32", "Y tú, una vez vuelto, confirma a tus hermanos.", "Jesús restauró a Pedro y le dio una tarea. Nuestros errores no tienen que ser el final cuando acudimos a Cristo con arrepentimiento.", "¿Necesitas recibir el perdón de Jesús y volver a servir?"], ["PERSONAJE BÍBLICO", "Priscila", "Hechos 18:26", "Le expusieron más exactamente el camino de Dios.", "Priscila colaboró para enseñar con mayor precisión. Podemos servir compartiendo la verdad con humildad y trabajando junto a otros.", "¿Cómo puedes ayudar a alguien a crecer en la fe?"], ["LIBRO BÍBLICO", "Proverbios", "Proverbios 1:7", "El principio de la sabiduría es el temor de Jehová.", "Proverbios enseña que la verdadera sabiduría comienza reconociendo a Dios. Busquemos su dirección antes de tomar decisiones.", "¿Qué decisión necesitas llevar delante de Dios?"], ["TEMA BÍBLICO", "Perdón", "Colosenses 3:13", "Perdonándoos unos a otros.", "Hemos recibido gracia y somos llamados a perdonar. El perdón no siempre es fácil, pero podemos pedir a Dios que sane nuestro corazón.", "¿Qué paso puedes dar hacia el perdón?"]]);extraMessages["Q"].push(...[["TEMA BÍBLICO", "Quietud delante de Dios", "Salmos 46:10", "Estad quietos, y conoced que yo soy Dios.", "En medio del ruido y la preocupación, necesitamos detenernos y reconocer quién es Dios. La quietud también puede ser un acto de confianza.", "¿Cuándo fue la última vez que apartaste un momento para estar en silencio delante de Dios?"], ["TEMA BÍBLICO", "Quebrantamiento", "Salmos 51:17", "Al corazón contrito y humillado no despreciarás tú, oh Dios.", "Dios recibe al que se acerca con arrepentimiento sincero. No escondamos nuestras faltas: confesémoslas y busquemos su restauración.", "¿Hay algo que necesitas confesar sinceramente al Señor?"], ["TEMA BÍBLICO", "Queja transformada en oración", "Salmos 142:2", "Delante de él expondré mi queja.", "La Biblia muestra que podemos expresar a Dios nuestro dolor con honestidad. Llevemos nuestras cargas a Él en vez de permitir que nos consuman.", "¿Qué preocupación necesitas expresar hoy en oración?"], ["TEMA BÍBLICO", "Querer la voluntad de Dios", "Mateo 6:10", "Hágase tu voluntad, como en el cielo, así también en la tierra.", "Jesús nos enseñó a poner la voluntad del Padre por encima de nuestros deseos. Orar también implica estar dispuestos a obedecer.", "¿En qué decisión necesitas buscar primero la voluntad de Dios?"], ["TEMA BÍBLICO", "Quererse unos a otros", "Juan 13:34", "Que os améis unos a otros; como yo os he amado.", "Jesús nos dejó el amor como señal de sus discípulos. Amarnos implica servir, perdonar y buscar el bien de los demás.", "¿Cómo puedes demostrar el amor de Cristo de manera práctica?"]]);extraMessages["R"].push(...[["PERSONAJE BÍBLICO", "Rahab", "Josué 2:11", "Jehová vuestro Dios es Dios arriba en los cielos.", "Rahab reconoció al Dios de Israel y actuó con fe. Su historia muestra que podemos volvernos al Señor y confiar en Él.", "¿Qué paso de fe necesitas dar hoy?"], ["PERSONAJE BÍBLICO", "Rut", "Rut 1:16", "Tu pueblo será mi pueblo, y tu Dios mi Dios.", "Rut mostró lealtad y amor en una etapa de incertidumbre. Su decisión nos anima a permanecer fieles y cuidar de quienes Dios pone a nuestro lado.", "¿A quién puedes acompañar con amor y fidelidad?"], ["PERSONAJE BÍBLICO", "Roboam", "1 Reyes 12:8", "Dejó el consejo de los ancianos.", "Roboam rechazó el consejo sabio y tomó una decisión perjudicial. Necesitamos escuchar con humildad a quienes nos orientan con sabiduría bíblica.", "¿Estás buscando y escuchando consejos sabios?"], ["LIBRO BÍBLICO", "Romanos", "Romanos 12:2", "Transformaos por medio de la renovación de vuestro entendimiento.", "Romanos enseña que el evangelio transforma nuestra manera de pensar y vivir. Dejemos que la Palabra renueve nuestras decisiones.", "¿Qué pensamiento necesitas reemplazar por una verdad bíblica?"], ["TEMA BÍBLICO", "Restauración", "Salmos 23:3", "Confortará mi alma.", "Dios restaura y guía. Cuando estemos cansados o desanimados, acerquémonos a Él y permitamos que su Palabra renueve nuestro interior.", "¿En qué área necesitas experimentar la restauración de Dios?"]]);extraMessages["S"].push(...[["PERSONAJE BÍBLICO", "Samuel", "1 Samuel 3:10", "Habla, porque tu siervo oye.", "Samuel aprendió a escuchar la voz de Dios. Cultivemos un corazón dispuesto a atender la Escritura y obedecer lo que el Señor enseña.", "¿Estás escuchando la Palabra con disposición para obedecer?"], ["PERSONAJE BÍBLICO", "Salomón", "1 Reyes 3:9", "Da, pues, a tu siervo corazón entendido.", "Salomón pidió sabiduría para gobernar. Nosotros también necesitamos pedir a Dios discernimiento para tomar decisiones que honren su nombre.", "¿En qué asunto necesitas pedir sabiduría al Señor?"], ["PERSONAJE BÍBLICO", "Silas", "Hechos 16:25", "Pablo y Silas oraban y cantaban himnos a Dios.", "Pablo y Silas alabaron a Dios incluso en la cárcel. La adoración puede sostener nuestra fe en circunstancias difíciles.", "¿Puedes adorar a Dios aun cuando atraviesas una dificultad?"], ["LIBRO BÍBLICO", "Santiago", "Santiago 1:22", "Sed hacedores de la palabra, y no tan solamente oidores.", "Santiago insiste en una fe que se demuestra con acciones. Escuchar la Biblia debe llevarnos a vivirla cada día.", "¿Qué enseñanza bíblica pondrás en práctica hoy?"], ["TEMA BÍBLICO", "Servicio", "Marcos 10:45", "El Hijo del Hombre no vino para ser servido, sino para servir.", "Jesús es nuestro modelo de servicio humilde. Seguirlo implica buscar oportunidades para ayudar y poner las necesidades de otros en consideración.", "¿A quién puedes servir sin esperar reconocimiento?"]]);extraMessages["T"].push(...[["PERSONAJE BÍBLICO", "Timoteo", "1 Timoteo 4:12", "Sé ejemplo de los creyentes en palabra, conducta, amor, espíritu, fe y pureza.", "Pablo animó a Timoteo a ser ejemplo aun siendo joven. Nuestra edad no impide que mostremos una fe madura y coherente.", "¿En qué aspecto de tu conducta puedes ser un mejor ejemplo?"], ["PERSONAJE BÍBLICO", "Tomás", "Juan 20:27", "No seas incrédulo, sino creyente.", "Jesús se acercó a Tomás en medio de sus dudas. Podemos llevar nuestras preguntas a Cristo y buscar respuestas en su Palabra.", "¿Qué duda necesitas presentar a Jesús con sinceridad?"], ["PERSONAJE BÍBLICO", "Tito", "Tito 2:7", "Presentándote tú en todo como ejemplo de buenas obras.", "Pablo llamó a Tito a enseñar con una conducta íntegra. La credibilidad de nuestro testimonio también depende de cómo vivimos.", "¿Tu conducta respalda lo que dices creer?"], ["LIBRO BÍBLICO", "Tesalonicenses", "1 Tesalonicenses 5:16", "Estad siempre gozosos.", "La carta anima a vivir con gozo, oración y gratitud. Estas prácticas nos ayudan a mantener la mirada puesta en Dios.", "¿Qué hábito espiritual necesitas fortalecer?"], ["TEMA BÍBLICO", "Temor de Dios", "Proverbios 9:10", "El temor de Jehová es el principio de la sabiduría.", "Temer a Dios significa reconocer su grandeza y vivir con reverencia. Esa actitud orienta nuestras decisiones y prioridades.", "¿Qué decisión cambiaría si recordaras la santidad de Dios?"]]);extraMessages["U"].push(...[["PERSONAJE BÍBLICO", "Uzías", "2 Crónicas 26:5", "Persistió en buscar a Dios en los días de Zacarías.", "Uzías prosperó mientras buscó al Señor, pero su historia también advierte sobre el orgullo. Mantengamos dependencia de Dios en todo tiempo.", "¿Sigues buscando a Dios cuando las cosas te salen bien?"], ["PERSONAJE BÍBLICO", "Uza", "2 Samuel 6:7", "La ira de Jehová se encendió contra Uza.", "El relato de Uza enseña que debemos acercarnos a Dios con reverencia y tomar en serio sus instrucciones.", "¿Estás tratando las cosas de Dios con reverencia?"], ["PERSONAJE BÍBLICO", "Uziel", "Éxodo 31:6", "He puesto sabiduría en el ánimo de todo sabio de corazón.", "Dios dio capacidades a personas para realizar el trabajo del tabernáculo. Nuestros talentos también pueden ponerse al servicio del Señor.", "¿Qué talento puedes usar para bendecir a tu comunidad?"], ["LIBRO BÍBLICO", "Un libro: 1 Juan", "1 Juan 4:19", "Nosotros le amamos a él, porque él nos amó primero.", "La primera carta de Juan recuerda que nuestro amor responde al amor que Dios nos mostró. Vivamos ese amor en acciones concretas.", "¿Cómo puedes responder al amor de Dios esta semana?"], ["TEMA BÍBLICO", "Unidad", "Efesios 4:3", "Solícitos en guardar la unidad del Espíritu.", "La unidad cristiana requiere humildad, paciencia y esfuerzo. Cuidemos la comunión y resolvamos nuestras diferencias con amor.", "¿Qué puedes hacer para promover la unidad en tu iglesia?"]]);extraMessages["V"].push(...[["PERSONAJE BÍBLICO", "Vasti", "Ester 1:12", "La reina Vasti no quiso comparecer.", "La historia de Vasti forma parte del contexto del libro de Ester. Nos invita a leer cada relato con atención y considerar las decisiones y sus consecuencias.", "¿Buscas comprender el contexto antes de sacar conclusiones?"], ["PERSONAJE BÍBLICO", "Vashti", "Ester 1:12", "La reina Vasti no quiso comparecer.", "Este episodio muestra una decisión dentro de una situación compleja. Al leer la Biblia, procuremos interpretar cada pasaje con cuidado y en su contexto.", "¿Estás leyendo la Escritura con atención a su contexto?"], ["PERSONAJE BÍBLICO", "Vasti (reina)", "Ester 1:19", "No venga más Vasti delante del rey Asuero.", "El relato de Vasti abre el escenario para los acontecimientos del libro de Ester. La Biblia presenta historias reales con decisiones y consecuencias.", "¿Qué puedes aprender al observar las decisiones de los personajes bíblicos?"], ["LIBRO BÍBLICO", "Vida de Jesús (Evangelios)", "Juan 10:10", "Yo he venido para que tengan vida, y para que la tengan en abundancia.", "Los Evangelios nos muestran quién es Jesús y cómo vivió. Conocer su vida nos ayuda a seguir sus pasos y confiar en Él.", "¿Qué aspecto del ejemplo de Jesús quieres imitar?"], ["TEMA BÍBLICO", "Verdad", "Juan 8:32", "Y conoceréis la verdad, y la verdad os hará libres.", "Jesús enseña que su verdad trae libertad. Busquemos conocerlo por medio de su Palabra y vivir de acuerdo con ella.", "¿Qué verdad bíblica necesitas recordar y aplicar?"]]);extraMessages["W"].push(...[["TEMA BÍBLICO", "Worship: adoración", "Salmos 95:6", "Venid, adoremos y postrémonos.", "La adoración reconoce quién es Dios y responde con reverencia. No se limita a cantar: también se expresa en obediencia y entrega.", "¿Tu adoración se refleja también en tu manera de vivir?"], ["TEMA BÍBLICO", "Walk with God: caminar con Dios", "Génesis 5:24", "Caminó, pues, Enoc con Dios.", "Caminar con Dios implica una relación constante, no solamente momentos aislados. Busquemos al Señor en nuestras decisiones diarias.", "¿Qué puedes hacer para mantener una comunión constante con Dios?"], ["TEMA BÍBLICO", "Wisdom: sabiduría", "Santiago 1:5", "Si alguno de vosotros tiene falta de sabiduría, pídala a Dios.", "Dios invita a pedir sabiduría. Antes de actuar impulsivamente, oremos y busquemos principios bíblicos para decidir.", "¿En qué situación necesitas pedir sabiduría hoy?"], ["TEMA BÍBLICO", "Witness: testimonio", "Hechos 1:8", "Y me seréis testigos.", "Jesús envía a sus discípulos a dar testimonio. Nuestras palabras y acciones pueden mostrar a otros quién es Cristo.", "¿Qué aspecto de tu vida puede dar un buen testimonio de Jesús?"], ["TEMA BÍBLICO", "Wait on the Lord: esperar en Dios", "Salmos 27:14", "Aguarda a Jehová; esfuérzate, y aliéntese tu corazón.", "Esperar en Dios requiere confianza y valentía. Mientras esperamos, sigamos haciendo lo correcto y afirmándonos en su Palabra.", "¿Qué estás esperando de Dios y cómo puedes ser fiel mientras tanto?"]]);extraMessages["X"].push(...[["TEMA BÍBLICO", "Exaltar a Dios", "Salmos 34:3", "Engrandeced a Jehová conmigo, y exaltemos a una su nombre.", "Exaltar a Dios es reconocer su grandeza junto a otros creyentes. La alabanza compartida fortalece nuestra comunión y dirige la mirada al Señor.", "¿Cómo puedes animar a otros a alabar a Dios?"], ["TEMA BÍBLICO", "Examinar el corazón", "Salmos 139:23", "Examíname, oh Dios, y conoce mi corazón.", "El salmista invita a Dios a examinar su interior. Pidamos al Señor que muestre lo que necesita ser corregido y nos guíe por su camino.", "¿Estás dispuesto a que Dios examine tus motivaciones?"], ["TEMA BÍBLICO", "Excelencia en el servicio", "Colosenses 3:23", "Y todo lo que hagáis, hacedlo de corazón.", "Servir con excelencia no significa buscar reconocimiento, sino trabajar con responsabilidad como para el Señor.", "¿Qué área de tu servicio puedes mejorar?"], ["TEMA BÍBLICO", "Ejemplo de Cristo", "1 Pedro 2:21", "Cristo padeció por nosotros, dejándonos ejemplo.", "Jesús nos dejó un modelo de humildad, amor y obediencia. Seguir sus pasos transforma la manera en que tratamos a los demás.", "¿Qué actitud de Jesús necesitas imitar hoy?"], ["TEMA BÍBLICO", "Esperanza en la cruz", "Gálatas 6:14", "Lejos esté de mí gloriarme, sino en la cruz de nuestro Señor Jesucristo.", "La cruz nos recuerda el centro del evangelio: la obra de Cristo. Nuestra confianza y orgullo deben estar en Él, no en nuestros méritos.", "¿Qué significa para ti vivir agradecido por la obra de Jesús?"]]);extraMessages["Y"].push(...[["PERSONAJE BÍBLICO", "Yael", "Jueces 4:21", "Entonces Jael mujer de Heber tomó una estaca.", "Jael aparece en el relato de la liberación de Israel. Su historia nos recuerda que Dios puede usar circunstancias y personas inesperadas para cumplir sus propósitos.", "¿Estás disponible para servir cuando surge una necesidad?"], ["PERSONAJE BÍBLICO", "Yair (Jair)", "Jueces 10:3-4", "Después de él se levantó Jair galaadita.", "Jair fue juez de Israel durante un periodo. Los relatos de los jueces nos invitan a considerar la necesidad de buscar a Dios con fidelidad.", "¿Estás buscando la dirección de Dios en tus responsabilidades?"], ["PERSONAJE BÍBLICO", "Yahaziel", "2 Crónicas 20:15", "No temáis ni os amedrentéis delante de esta multitud.", "Yahaziel transmitió un mensaje de ánimo al pueblo. Cuando enfrentamos desafíos, recordemos que Dios puede sostenernos y guiarnos.", "¿Qué temor necesitas entregar al Señor?"], ["LIBRO BÍBLICO", "Yonas (Jonás)", "Jonás 2:2", "Invoqué en mi angustia a Jehová, y él me oyó.", "Jonás aprendió que no podía huir de Dios. Aun cuando fallamos, podemos clamar al Señor y responder con obediencia.", "¿Hay alguna instrucción de Dios que estás evitando?"], ["TEMA BÍBLICO", "Yugo de Cristo", "Mateo 11:29", "Llevad mi yugo sobre vosotros, y aprended de mí.", "Jesús invita a aprender de Él y encontrar descanso para el alma. Seguirlo implica confiar en su enseñanza y caminar bajo su dirección.", "¿Qué carga necesitas entregar a Jesús?"]]);extraMessages["Z"].push(...[["PERSONAJE BÍBLICO", "Zaqueo", "Lucas 19:8", "La mitad de mis bienes doy a los pobres.", "El encuentro con Jesús llevó a Zaqueo a mostrar arrepentimiento con acciones. Una vida transformada produce cambios visibles.", "¿Qué cambio concreto puede demostrar tu arrepentimiento?"], ["PERSONAJE BÍBLICO", "Zacarías (sacerdote)", "Lucas 1:13", "Tu oración ha sido oída.", "Zacarías recibió una respuesta de Dios después de esperar. Su historia nos anima a perseverar en oración y confiar en los tiempos del Señor.", "¿En qué petición necesitas seguir confiando?"], ["PERSONAJE BÍBLICO", "Zorobabel", "Esdras 3:2", "Edificaron el altar del Dios de Israel.", "Zorobabel participó en la reconstrucción y en el restablecimiento de la adoración. Las tareas importantes comienzan poniendo a Dios en el centro.", "¿Qué necesitas poner nuevamente en primer lugar en tu vida?"], ["LIBRO BÍBLICO", "Zacarías", "Zacarías 4:6", "No con ejército, ni con fuerza, sino con mi Espíritu.", "El mensaje recuerda que la obra de Dios no depende únicamente de la fuerza humana. Sirvamos confiando en la ayuda del Espíritu de Dios.", "¿En qué tarea necesitas depender más de Dios?"], ["TEMA BÍBLICO", "Zelo por Dios", "Romanos 12:11", "En lo que requiere diligencia, no perezosos; fervientes en espíritu.", "El celo espiritual se expresa en servicio constante y entusiasmo por honrar al Señor. Cuidemos que nuestra pasión vaya acompañada de amor y sabiduría.", "¿Cómo puedes renovar tu entusiasmo por servir a Dios?"]]);

const startButton = document.getElementById("startButton");
const gameSection = document.getElementById("gameSection");
const resultSection = document.getElementById("resultSection");
const rouletteSection = document.getElementById("rouletteSection");
const wheel = document.getElementById("wheel");
const wheelLabels = document.getElementById("wheelLabels");
const startSpin = document.getElementById("startSpin");
const stopSpin = document.getElementById("stopSpin");
const initialInput = document.getElementById("initialInput");
const letterForm = document.getElementById("letterForm");

function showSection(section) {
  document.getElementById("inicio").classList.add("hidden");
  gameSection.classList.add("hidden");
  resultSection.classList.add("hidden");
  rouletteSection.classList.add("hidden");
  section.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

startButton.addEventListener("click", () => {
  showSection(gameSection);
  setTimeout(() => initialInput.focus(), 250);
});

document.getElementById("backButton").addEventListener("click", () => {
  document.getElementById("inicio").classList.remove("hidden");
  gameSection.classList.add("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
});

initialInput.addEventListener("input", () => {
  initialInput.value = initialInput.value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase().slice(0, 1);
});

let currentLetter = "";
let currentOptions = [];
let chosenMessage = null;
let spinTimer = null;

function prepareWheel(letter) {
  currentLetter = letter;
  currentOptions = [messages[letter], ...extraMessages[letter].map(item => ({
    kind: item[0], name: item[1], ref: item[2], verse: item[3],
    reflection: item[4], question: item[5],
    intro: `Un mensaje bíblico relacionado con la letra ${letter} para ayudarte a meditar en la Palabra de Dios.`
  }))];

  document.getElementById("rouletteSubtitle").textContent =
    `La letra ${letter} tiene ${currentOptions.length} opciones. ¡Gira y descubre cuál te toca!`;

  wheelLabels.innerHTML = "";
  const colors = ["#1e5aa8", "#f2c94c", "#173b70"];
  const segment = 360 / currentOptions.length;
  wheel.style.background = `conic-gradient(${currentOptions.map((_, i) =>
    `${colors[i % colors.length]} ${i * segment}deg ${(i + 1) * segment}deg`
  ).join(", ")})`;

  currentOptions.forEach((item, index) => {
    const label = document.createElement("span");
    label.className = "wheel-label";
    label.textContent = item.name;
    const angle = index * segment + segment / 2;
    const compact = currentOptions.length > 6;
    label.style.width = compact ? "72px" : "94px";
    label.style.marginLeft = compact ? "-36px" : "-47px";
    label.style.marginTop = compact ? "-11px" : "-13px";
    label.style.fontSize = compact ? "9px" : "11px";
    const radius = window.innerWidth <= 480 ? (compact ? 76 : 82) : (compact ? 102 : 98);
    label.style.transform = `rotate(${angle}deg) translateY(-${radius}px) rotate(-${angle}deg)`;
    wheelLabels.appendChild(label);
  });

  wheel.classList.remove("spinning");
  wheel.style.transform = "rotate(0deg)";
  startSpin.classList.remove("hidden");
  stopSpin.classList.add("hidden");
  document.getElementById("rouletteHint").textContent = "Cuando estés listo, presiona INICIAR.";
}

letterForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const letter = initialInput.value.trim().toUpperCase();
  if (!letter || !messages[letter] || !extraMessages[letter]) {
    document.getElementById("inputHint").textContent = "Por favor, escribe una letra de la A a la Z.";
    initialInput.focus();
    return;
  }
  prepareWheel(letter);
  showSection(rouletteSection);
});

startSpin.addEventListener("click", () => {
  chosenMessage = null;
  wheel.classList.add("spinning");
  startSpin.classList.add("hidden");
  stopSpin.classList.remove("hidden");
  document.getElementById("rouletteHint").textContent = "¡Está girando! Presiona DETENER cuando quieras.";
});

stopSpin.addEventListener("click", () => {
  if (!wheel.classList.contains("spinning")) return;
  wheel.classList.remove("spinning");
  // El mensaje se elige al detener la ruleta.
  const winnerIndex = Math.floor(Math.random() * currentOptions.length);
  chosenMessage = currentOptions[winnerIndex];
  const segment = 360 / currentOptions.length;
  const finalRotation = 360 * 5 + (360 - (winnerIndex * segment + segment / 2));
  wheel.style.transition = "transform 1.1s cubic-bezier(.12,.75,.18,1)";
  wheel.style.transform = `rotate(${finalRotation}deg)`;
  startSpin.classList.remove("hidden");
  stopSpin.classList.add("hidden");
  document.getElementById("rouletteHint").textContent = "¡La ruleta se detuvo! Preparando tu mensaje…";

  window.setTimeout(() => {
    if (!chosenMessage) return;
    const item = chosenMessage;
    document.getElementById("resultLetter").textContent = currentLetter;
    document.getElementById("resultKind").textContent = item.kind;
    document.getElementById("resultName").textContent = item.name;
    document.getElementById("resultIntro").textContent = item.intro;
    document.getElementById("verseReference").textContent = item.ref;
    document.getElementById("verseText").textContent = "“" + item.verse + "”";
    document.getElementById("reflectionText").textContent = item.reflection;
    document.getElementById("reflectionQuestion").textContent = item.question;
    document.getElementById("referenceNote").textContent =
      "Lee el pasaje completo en tu Biblia para conocer su contexto. Los fragmentos bíblicos se presentan como extractos breves de referencia.";
    wheel.style.transition = "";
    showSection(resultSection);
  }, 1250);
});

document.getElementById("changeLetterButton").addEventListener("click", () => {
  rouletteSection.classList.add("hidden");
  gameSection.classList.remove("hidden");
  initialInput.focus();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

document.getElementById("playAgainButton").addEventListener("click", () => {
  initialInput.value = "";
  chosenMessage = null;
  document.getElementById("inputHint").textContent = "Por ejemplo: si te llamas Jonatan, escribe J.";
  showSection(gameSection);
  setTimeout(() => initialInput.focus(), 250);
});

document.getElementById("homeButton").addEventListener("click", () => {
  initialInput.value = "";
  document.getElementById("inicio").classList.remove("hidden");
  gameSection.classList.add("hidden");
  resultSection.classList.add("hidden");
  rouletteSection.classList.add("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
});


// Interruptor de vista clara / oscura
const themeToggle = document.getElementById("themeToggle");
const themeLabel = document.getElementById("themeLabel");

function applyTheme(isDark) {
  document.body.classList.toggle("dark", isDark);
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute("aria-label", isDark ? "Activar vista clara" : "Activar vista oscura");
  themeLabel.textContent = isDark ? "MODO OSCURO" : "MODO CLARO";
}

const savedTheme = localStorage.getItem("nuevaVidaTheme");
applyTheme(savedTheme === "dark");

themeToggle.addEventListener("click", () => {
  const isDark = !document.body.classList.contains("dark");
  applyTheme(isDark);
  localStorage.setItem("nuevaVidaTheme", isDark ? "dark" : "light");
});
