/**
 * Contenido largo de cada página de tratamiento.
 *
 * Los datos "duros" del servicio (nombre, slug, meta) viven en site.config.ts;
 * aquí solo va la redacción. Reglas de contenido (salud):
 *   · nada de promesas de resultado ni de "sin dolor garantizado";
 *   · nada de antes/después ni precios inventados — el costo se da por escrito;
 *   · todo tratamiento se revisa contra `revisadoPor` (id de medicalTeam).
 */

export interface DetalleServicio {
  /** Frase de entrada bajo el H1 */
  entrada: string;
  /** Cómo se realiza — alimenta también schema.howPerformed */
  comoSeHace: string;
  /** Preparación previa del paciente — schema.preparation */
  preparacion: string;
  /** Cuidados posteriores — schema.followup */
  despues: string;
  /** Señales por las que un paciente busca este tratamiento */
  cuando: string[];
  /** Qué incluye la cita */
  incluye: string[];
  /** Bloques de texto de la página */
  secciones: { titulo: string; parrafos: string[] }[];
  faqs: { question: string; answer: string }[];
  /** Mensaje prellenado del CTA de WhatsApp */
  mensajeWA: string;
  /** id en medicalTeam de quien revisa clínicamente esta página */
  revisadoPor: string;
  revisadoEl: string; // YYYY-MM-DD
}

const REVISOR = 'dra-cassandra-velasquez';
const REVISION = '2026-07-25';

export const SERVICIOS: Record<string, DetalleServicio> = {
  'limpieza-dental': {
    entrada:
      'La limpieza dental profesional (profilaxis) retira el sarro y las manchas que el cepillo ya no puede quitar. Es el tratamiento más barato que existe y el que evita los caros.',
    comoSeHace:
      'Se retira el sarro con ultrasonido y curetas, se pule la superficie del diente y se revisa el estado de las encías. La cita dura entre 30 y 50 minutos según cuánto sarro haya acumulado.',
    preparacion:
      'No requiere preparación especial. Avísanos si estás embarazada, tomas anticoagulantes o tienes alguna condición cardiaca, para ajustar el procedimiento.',
    despues:
      'Puedes comer normalmente el mismo día. Si hubo inflamación de encías puede haber sensibilidad leve por 24 a 48 horas.',
    cuando: [
      'Te sangran las encías al cepillarte o al usar hilo dental.',
      'Ves una capa amarilla o café en la base de los dientes.',
      'Sientes los dientes "ásperos" aunque te acabes de cepillar.',
      'Tienes mal aliento que no se quita con enjuague.',
      'Han pasado más de seis meses desde tu última limpieza.',
    ],
    incluye: [
      'Revisión completa de dientes y encías',
      'Remoción de sarro con ultrasonido',
      'Pulido y eliminación de manchas superficiales',
      'Explicación de qué encontramos y qué sigue',
      'Presupuesto por escrito si hace falta otro tratamiento',
    ],
    secciones: [
      {
        titulo: 'Por qué el cepillo no basta',
        parrafos: [
          'La placa bacteriana se forma todos los días. Si no se retira en unas horas, se mineraliza y se convierte en sarro: una capa dura que ya no sale con cepillo ni con hilo, solo con instrumental.',
          'Ese sarro se acumula en el borde de la encía y la mantiene inflamada. Mantenida en el tiempo, esa inflamación (gingivitis) puede avanzar a periodontitis, que destruye el hueso que sostiene el diente. Esa es la razón principal por la que un adulto pierde dientes en México, y avanza sin dolor durante años.',
        ],
      },
      {
        titulo: 'Cada cuánto conviene hacerla',
        parrafos: [
          'La referencia general para una persona sana es cada seis meses. Si fumas, usas brackets, tienes diabetes o ya hubo enfermedad de encías, el intervalo suele acortarse: en la valoración te decimos cuál es tu caso y por qué.',
          'Entre más seguido vengas, menos sarro hay que retirar y más corta y cómoda resulta la cita.',
        ],
      },
      {
        titulo: '¿Y el costo?',
        parrafos: [
          'Te damos el costo por escrito antes de empezar, en la misma valoración. Si en la revisión encontramos algo más —una caries, una encía que necesita tratamiento— te decimos qué es urgente y qué puede esperar, y decides tú.',
        ],
      },
    ],
    faqs: [
      {
        question: '¿Duele la limpieza dental?',
        answer:
          'Normalmente no. Si hay sensibilidad es porque ya existe inflamación en las encías o mucho sarro acumulado; en ese caso se usa anestesia tópica. Entre más seguido se realice, más rápida y cómoda resulta.',
      },
      {
        question: '¿La limpieza dental desgasta o afloja los dientes?',
        answer:
          'No. El ultrasonido retira el sarro, no el esmalte. La sensación de que los dientes "quedaron flojos" aparece cuando el sarro era tanto que estaba funcionando como férula sobre encías ya enfermas: lo que se percibe es la movilidad que ya existía debajo.',
      },
      {
        question: '¿Me van a dejar los dientes blancos?',
        answer:
          'La limpieza retira manchas superficiales de café, tabaco o refresco y devuelve el color natural del diente, pero no lo aclara más allá de ese tono. Si buscas un tono más claro, eso es aclaramiento dental y es otro tratamiento.',
      },
      {
        question: '¿Cuánto dura la cita?',
        answer:
          'Entre 30 y 50 minutos, según cuánto sarro haya que retirar. Si hace falta más de una sesión, te lo decimos en la valoración, antes de empezar.',
      },
    ],
    mensajeWA: 'Hola, quiero agendar una limpieza dental.',
    revisadoPor: REVISOR,
    revisadoEl: REVISION,
  },

  'aclaramiento-dental': {
    entrada:
      'El aclaramiento dental profesional aclara el tono de tus dientes con gel supervisado y valoración previa. No es un producto de mostrador: es un procedimiento con indicaciones y contraindicaciones.',
    comoSeHace:
      'Se aísla y protege la encía, se aplica el gel aclarador sobre el esmalte en sesiones controladas y se mide el tono antes y después. Según el caso puede indicarse aclaramiento en consultorio, con férulas para casa, o una combinación de ambos.',
    preparacion:
      'Antes de aclarar se revisa que no haya caries activas, encías inflamadas ni restauraciones filtradas. Si las hay, se tratan primero: aclarar sobre un diente enfermo aumenta la sensibilidad y el resultado es irregular.',
    despues:
      'Durante las primeras 48 horas conviene evitar café, vino tinto, refresco de cola, curry y tabaco. Puede haber sensibilidad temporal al frío, que cede en pocos días.',
    cuando: [
      'Tus dientes se ven más amarillos con los años y quieres un tono más claro.',
      'Tienes manchas por café, té, vino o tabaco.',
      'Vas a un evento y quieres una mejora visible, con tiempo suficiente para hacerlo bien.',
      'Compraste un kit por internet y no quieres arriesgar tu esmalte.',
    ],
    incluye: [
      'Valoración previa de caries, encías y restauraciones',
      'Registro del tono inicial',
      'Protocolo de aclaramiento supervisado',
      'Indicaciones escritas para el cuidado posterior',
      'Presupuesto por escrito antes de empezar',
    ],
    secciones: [
      {
        titulo: 'Qué puede y qué no puede hacer un aclaramiento',
        parrafos: [
          'El aclaramiento actúa sobre el diente natural. No cambia el color de resinas, coronas ni carillas: si tienes una resina en un diente frontal, después del aclaramiento va a notarse más oscura y probablemente haya que reemplazarla. Eso se te dice antes, no después.',
          'El resultado depende del tono de partida y del tipo de mancha. Las manchas amarillentas responden mejor que las grisáceas. Las manchas por tetraciclinas o por fluorosis responden poco y a veces requieren otra solución. No prometemos un tono específico: te decimos qué esperar en tu caso.',
        ],
      },
      {
        titulo: 'Por qué la valoración previa no es opcional',
        parrafos: [
          'El gel aclarador atraviesa el esmalte. Si hay una caries, una fisura o una encía inflamada, ese contacto duele y puede agravar el problema existente.',
          'El riesgo real no está en el aclaramiento profesional, sino en aplicarlo sin revisar antes qué hay en la boca. Por eso aquí primero se revisa y después se aclara.',
        ],
      },
      {
        titulo: 'Cuánto dura el resultado',
        parrafos: [
          'Depende de tus hábitos. El café, el tabaco y los refrescos oscuros vuelven a manchar. Con higiene y limpiezas periódicas, el resultado se sostiene bastante más tiempo; sin eso, se pierde antes. Te damos las indicaciones por escrito.',
        ],
      },
    ],
    faqs: [
      {
        question: '¿El aclaramiento dental daña el esmalte?',
        answer:
          'No, cuando se hace con protocolo profesional y valoración previa. El riesgo está en los kits de internet y en aclarar sin revisar antes si hay caries o encías inflamadas.',
      },
      {
        question: '¿Voy a quedar con sensibilidad?',
        answer:
          'Puede aparecer sensibilidad al frío durante los primeros días; es temporal y se maneja con pasta desensibilizante y ajustando el protocolo. Si ya tienes sensibilidad previa, dilo en la valoración para adaptarlo.',
      },
      {
        question: '¿Sirve si tengo resinas o coronas en los dientes de adelante?',
        answer:
          'El aclaramiento no cambia el color de resinas ni coronas. Si las tienes en zona visible, lo más probable es que haya que cambiarlas después para que el color coincida. Eso entra en el presupuesto desde el inicio.',
      },
      {
        question: '¿Puedo aclararme si estoy embarazada o amamantando?',
        answer:
          'No es un tratamiento urgente, así que la recomendación habitual es posponerlo. Coméntanos tu situación y te decimos qué sí conviene hacer mientras tanto.',
      },
    ],
    mensajeWA: 'Hola, quiero información sobre el aclaramiento dental.',
    revisadoPor: REVISOR,
    revisadoEl: REVISION,
  },

  'resinas-esteticas': {
    entrada:
      'Las resinas estéticas reparan un diente dañado por caries o fractura con un material del color de tu diente. Se ve como diente, no como un parche metálico.',
    comoSeHace:
      'Se retira el tejido dañado, se aísla el diente, se adhiere la resina por capas y se fotocura cada una. Al final se ajusta la mordida y se pule. Casi siempre se resuelve en una sola cita.',
    preparacion:
      'No requiere preparación. Si el diente está muy sensible o hay dolor espontáneo, avísanos: puede indicar que la caries llegó al nervio y que el tratamiento necesario es otro.',
    despues:
      'Se puede comer el mismo día, esperando a que pase la anestesia. La resina no requiere tiempo de fraguado: al salir del consultorio ya está lista.',
    cuando: [
      'Tienes una mancha oscura o un agujero visible en un diente.',
      'Se te fracturó un pedacito de diente.',
      'Tienes una amalgama metálica antigua que quieres cambiar.',
      'Se te quedó comida atrapada siempre en el mismo punto.',
      'Sientes molestia al comer dulce o frío en un diente específico.',
    ],
    incluye: [
      'Diagnóstico de la extensión del daño',
      'Eliminación del tejido cariado',
      'Restauración con resina del color de tu diente',
      'Ajuste de mordida y pulido',
      'Indicaciones de cuidado por escrito',
    ],
    secciones: [
      {
        titulo: 'Resina o amalgama',
        parrafos: [
          'La resina se adhiere al diente, lo que permite conservar más tejido sano al preparar la cavidad, y su color se elige para que coincida con el tuyo.',
          'Requiere un campo seco durante la colocación y una técnica cuidadosa por capas. Bien hecha, es la opción habitual hoy para restauraciones de tamaño pequeño y medio.',
        ],
      },
      {
        titulo: 'Cuándo una resina ya no es suficiente',
        parrafos: [
          'Si la caries destruyó buena parte del diente o llegó al nervio, una resina no lo sostiene: el diente termina fracturándose. En esos casos lo indicado es otro tratamiento (endodoncia, incrustación o corona), y te lo decimos con claridad aunque sea más caro que una resina.',
          'Preferimos decírtelo antes que colocar algo que sabemos que va a fallar en seis meses.',
        ],
      },
      {
        titulo: 'Cuánto duran',
        parrafos: [
          'Una resina bien colocada y bien cuidada dura años, pero no es para siempre: puede pigmentarse en los bordes o desgastarse, sobre todo si aprietas los dientes o consumes muchas bebidas ácidas. En cada revisión se checa el estado de tus restauraciones.',
        ],
      },
    ],
    faqs: [
      {
        question: '¿Se nota la resina?',
        answer:
          'El color se selecciona contra tus dientes antes de colocarla. En dientes frontales el objetivo es que no se distinga; en molares el criterio principal es que selle bien y resista la masticación.',
      },
      {
        question: '¿Se puede cambiar una amalgama metálica por resina?',
        answer:
          'Sí, y es una consulta frecuente por motivo estético. En la valoración se revisa si el diente tiene suficiente estructura para sostener una resina o si conviene otra solución.',
      },
      {
        question: '¿Cuánto dura la cita?',
        answer:
          'Una resina sencilla se resuelve en 30 a 45 minutos. Si son varias, se puede organizar por cuadrantes para que no pases toda la mañana en el sillón.',
      },
      {
        question: '¿Necesito anestesia?',
        answer:
          'Depende de qué tan profunda sea la caries. En lesiones superficiales muchas veces no hace falta; en las profundas sí, y se te dice antes de empezar.',
      },
    ],
    mensajeWA: 'Hola, quiero información sobre resinas estéticas.',
    revisadoPor: REVISOR,
    revisadoEl: REVISION,
  },

  'eliminacion-de-caries': {
    entrada:
      'La caries no se detiene sola y no duele hasta que ya avanzó. Detectarla temprano es la diferencia entre una resina de una cita y una endodoncia con corona.',
    comoSeHace:
      'Se localiza la lesión mediante exploración clínica y, cuando hace falta, radiografía. Se retira el tejido cariado y se restaura el diente en la misma cita, normalmente con resina.',
    preparacion:
      'No requiere preparación especial. Si hay dolor espontáneo o que te despierta por la noche, dilo al agendar: eso cambia la prioridad de la cita.',
    despues:
      'Espera a que pase la anestesia antes de comer. Puede haber sensibilidad leve al frío unos días, que va cediendo.',
    cuando: [
      'Ves un punto café u oscuro en la superficie de un diente.',
      'Sientes un "hoyito" con la lengua.',
      'Te duele al comer dulce, frío o caliente.',
      'Se te queda comida atrapada siempre en el mismo lugar.',
      'Tienes mal aliento persistente en una zona.',
    ],
    incluye: [
      'Revisión completa para detectar todas las lesiones, no solo la que duele',
      'Radiografía cuando es necesaria para ver entre los dientes',
      'Eliminación del tejido cariado',
      'Restauración del diente en la misma cita cuando es posible',
      'Plan de tratamiento priorizado y por escrito',
    ],
    secciones: [
      {
        titulo: 'Por qué no esperar a que duela',
        parrafos: [
          'El esmalte no tiene terminaciones nerviosas. Una caries puede atravesarlo por completo sin que sientas nada. El dolor aparece cuando la lesión ya llegó a la dentina o al nervio, y en ese punto el tratamiento ya no es una resina sencilla.',
          'Ese es el motivo de las revisiones periódicas: encontrarla mientras todavía es barata de resolver.',
        ],
      },
      {
        titulo: 'Qué pasa si ya llegó al nervio',
        parrafos: [
          'Cuando la caries alcanza la pulpa, el diente necesita endodoncia (tratamiento de conducto) y, después, una restauración que lo proteja de la fractura. Es más caro y son más citas.',
          'Si ese es tu caso te lo explicamos con el costo total antes de empezar, y te decimos qué pasa si decides esperar. La decisión es tuya, pero informada.',
        ],
      },
      {
        titulo: 'Cómo evitar la siguiente',
        parrafos: [
          'La caries es una enfermedad, no un accidente: depende de la placa bacteriana, la frecuencia de azúcar y la calidad del cepillado. En la cita se revisa tu técnica de cepillado y se identifican los puntos donde se te está acumulando placa.',
          'Corregir eso vale más que cualquier resina.',
        ],
      },
    ],
    faqs: [
      {
        question: '¿Se puede quitar una caries sin anestesia?',
        answer:
          'En lesiones superficiales, con frecuencia sí. Cuando la caries es profunda y está cerca del nervio, la anestesia es lo indicado. Se te dice antes de empezar, no a medio procedimiento.',
      },
      {
        question: 'Me dijeron que tengo varias caries. ¿Se hacen todas de una vez?',
        answer:
          'Se organiza el tratamiento por prioridad: primero lo que puede empeorar rápido o causar dolor, después el resto. Se puede trabajar por cuadrantes para reducir el número de citas.',
      },
      {
        question: '¿Una mancha oscura siempre es caries?',
        answer:
          'No. Puede ser una pigmentación externa, una fisura del esmalte o una caries detenida que no requiere tratamiento. Se distingue en la exploración clínica y, si hace falta, con radiografía.',
      },
      {
        question: '¿Los dientes de leche con caries se tratan o se esperan a que se caigan?',
        answer:
          'Se tratan. Una caries en un diente de leche duele igual, puede infectarse y afecta al diente permanente que viene debajo. En la valoración se revisa cada caso.',
      },
    ],
    mensajeWA: 'Hola, creo que tengo una caries y quiero agendar una revisión.',
    revisadoPor: REVISOR,
    revisadoEl: REVISION,
  },

  odontopediatria: {
    entrada:
      'Atención dental para niños con el tiempo que hace falta. Le explicamos al niño qué va a pasar antes de hacerlo, y los papás pueden estar presentes.',
    comoSeHace:
      'La primera cita es de familiarización y revisión: el niño conoce el consultorio, el instrumental y a la doctora antes de cualquier tratamiento. Según la edad y lo que se encuentre, se indican revisión preventiva, aplicación de flúor, selladores de fosetas y fisuras o restauraciones.',
    preparacion:
      'Ayuda mucho no anticiparle miedo en casa: evita frases como "no te va a doler" o "no te van a inyectar", porque introducen la idea. Con decirle que van a contar y revisar sus dientes es suficiente.',
    despues:
      'Si hubo anestesia, vigila que no se muerda el labio o el cachete dormido durante la hora siguiente. Se le explica al niño y a quien lo acompaña.',
    cuando: [
      'Es la primera vez que va al dentista y quieres que la experiencia no sea traumática.',
      'Le ves manchas blancas o cafés en los dientes.',
      'Se queja de dolor al comer.',
      'Tuvo un golpe en la boca.',
      'Han pasado más de seis meses desde su última revisión.',
    ],
    incluye: [
      'Cita de familiarización antes de cualquier procedimiento',
      'Revisión completa adaptada a la edad',
      'Explicación al niño con palabras que entiende',
      'Orientación a los papás sobre cepillado y dieta',
      'Presupuesto por escrito si hace falta tratamiento',
    ],
    secciones: [
      {
        titulo: 'Cómo trabajamos con niños',
        parrafos: [
          'Sin apuro y sin regaños. Antes de tocar nada, se le enseña el instrumental y se le explica qué hace cada cosa. Un niño que entiende lo que va a pasar colabora mucho más que uno al que se le sorprende.',
          'Los papás pueden estar presentes. Si en alguna cita conviene que esperen afuera, se les explica por qué y se decide en conjunto.',
        ],
      },
      {
        titulo: 'Cuándo llevarlo por primera vez',
        parrafos: [
          'La recomendación de las asociaciones de odontopediatría es la primera visita alrededor del año de edad o cuando salga el primer diente, aunque sea solo para revisión y orientación.',
          'En la práctica, muchos papás llegan cuando ya hay un problema. Nunca es tarde, pero llegar antes de que duela cambia por completo cómo vive el niño la experiencia.',
        ],
      },
      {
        titulo: 'Los dientes de leche sí importan',
        parrafos: [
          'Guardan el espacio para los dientes permanentes, permiten masticar bien y participan en el habla. Una caries no tratada en un diente de leche puede infectarse y afectar al permanente que se está formando debajo.',
          'Que se vayan a caer no significa que no haya que cuidarlos.',
        ],
      },
    ],
    faqs: [
      {
        question: '¿Desde qué edad atienden niños?',
        answer:
          'Desde los 3 años, cuando ya salió la dentadura completa de leche. La recomendación general es la primera visita al año de edad, aunque sea solo para revisión preventiva y orientación a los papás.',
      },
      {
        question: 'Mi hijo le tiene pánico al dentista, ¿qué hacen?',
        answer:
          'La primera cita se dedica a que conozca el consultorio sin que se le haga nada. Se avanza al ritmo del niño. Si en una cita no se logra, se agenda otra: forzar deja un miedo que dura años.',
      },
      {
        question: '¿Puedo estar con él durante la consulta?',
        answer:
          'Sí. En la mayoría de los casos ayuda que el papá o la mamá estén presentes. Si en algún momento conviene lo contrario, se explica el motivo antes.',
      },
      {
        question: '¿Los selladores y el flúor son necesarios?',
        answer:
          'Son medidas preventivas con respaldo clínico para reducir el riesgo de caries en molares recién salidos. Se indican según el riesgo de cada niño, no de forma automática.',
      },
    ],
    mensajeWA: 'Hola, quiero agendar una cita para mi hijo(a).',
    revisadoPor: REVISOR,
    revisadoEl: REVISION,
  },

  'valoracion-y-presupuesto': {
    entrada:
      'Una revisión completa, un diagnóstico explicado en español y un presupuesto por escrito. Sabes qué tienes, qué es urgente y cuánto cuesta antes de decidir nada.',
    comoSeHace:
      'Se revisan dientes, encías, mordida y tejidos blandos. Cuando hace falta, se toma radiografía. Después se te explica qué se encontró, qué conviene tratar primero y cuánto cuesta cada cosa, y se te entrega por escrito.',
    preparacion:
      'Trae estudios previos si los tienes (radiografías, presupuestos de otro consultorio) y la lista de medicamentos que tomas.',
    despues:
      'Te vas con el diagnóstico y el presupuesto. No hay obligación de agendar tratamiento el mismo día.',
    cuando: [
      'Hace mucho que no vas al dentista y no sabes por dónde empezar.',
      'Te dieron un presupuesto en otro lado y quieres una segunda opinión.',
      'Tienes molestias pero no sabes de dónde vienen.',
      'Quieres saber qué te falta antes de comprometer un gasto.',
    ],
    incluye: [
      'Revisión de dientes, encías, mordida y tejidos blandos',
      'Radiografía cuando el caso lo requiere',
      'Diagnóstico explicado sin tecnicismos',
      'Plan de tratamiento priorizado: urgente, conveniente y opcional',
      'Presupuesto por escrito, con el costo de cada procedimiento',
    ],
    secciones: [
      {
        titulo: 'Qué significa "presupuesto por escrito"',
        parrafos: [
          'Que sales del consultorio con un documento donde está cada procedimiento y su costo, no con una cifra dicha de memoria. Si en el camino aparece algo que no estaba previsto, se te avisa y se te pregunta antes de hacerlo.',
          'No cobramos sorpresas. Si un tratamiento resulta más caro de lo que pensabas, prefieres saberlo antes.',
        ],
      },
      {
        titulo: 'Segunda opinión',
        parrafos: [
          'Es completamente válido pedirla, y aquí no se toma a mal. Si traes un plan de tratamiento de otro consultorio, se revisa y se te dice con qué se coincide y con qué no, y por qué.',
          'A veces la conclusión es que el otro plan estaba bien. Eso también se dice.',
        ],
      },
      {
        titulo: 'Qué es urgente y qué puede esperar',
        parrafos: [
          'No todo tiene que hacerse este mes. En el plan se separa lo que puede empeorar rápido de lo que puede esperar y de lo que es puramente estético.',
          'Con esa separación puedes distribuir el gasto en el tiempo sin que el problema crezca.',
        ],
      },
    ],
    faqs: [
      {
        question: '¿Cuánto cuesta la valoración?',
        answer:
          'Escríbenos por WhatsApp y te confirmamos el costo vigente el mismo día, sin compromiso de agendar. Incluye revisión completa, diagnóstico y presupuesto detallado por escrito.',
      },
      {
        question: '¿Estoy obligado a hacerme el tratamiento ahí?',
        answer:
          'No. La valoración te deja un diagnóstico y un presupuesto; qué hacer con eso lo decides tú, con el tiempo que necesites.',
      },
      {
        question: '¿Incluye radiografía?',
        answer:
          'Se toma cuando el caso lo requiere para ver lo que la exploración clínica no alcanza, por ejemplo caries entre los dientes o el estado del hueso. Si hace falta, se te dice antes.',
      },
      {
        question: '¿Cuánto dura la cita?',
        answer:
          'Alrededor de 40 minutos entre revisión y explicación. La idea es que salgas entendiendo lo que tienes, no con una hoja que no sabes leer.',
      },
    ],
    mensajeWA: 'Hola, quiero agendar una valoración y saber el costo.',
    revisadoPor: REVISOR,
    revisadoEl: REVISION,
  },
};
