export const poeData = {
    'corazon-delator': {
        title: 'El corazón delator',
        subtitle: 'Un descenso a la locura y la paranoia guiado por el latido incesante de la culpa.',
        summary: 'Un cuento clásico de terror psicológico donde un narrador anónimo, obsesionado con el "ojo de buitre" de un anciano con el que convive, planifica y ejecuta su asesinato. Su aparente crimen perfecto se desmorona cuando la culpa se manifiesta como el sonido del corazón de la víctima, latiendo bajo las tablas del suelo.',
        themes: ['Culpa', 'Locura', 'Paranoia', 'El Ojo y la Mirada'],
        videoUrl: 'https://www.youtube.com/embed/H24c8P307YQ', // Placeholder valid video ID format
        timeline: [
            { time: 'Noche 1-7', event: 'La Observación', desc: 'El narrador espía al anciano mientras duerme, iluminando solo su "ojo de buitre".' },
            { time: 'Noche 8', event: 'El Asesinato', desc: 'El anciano despierta aterrorizado. El narrador lo asfixia bajo la cama.' },
            { time: 'Madrugada', event: 'El Ocultamiento', desc: 'Descuartiza el cadáver y lo esconde bajo las tablas del suelo, borrando toda evidencia.' },
            { time: 'Amanecer', event: 'La Policía', desc: 'Llegan los oficiales. El narrador los recibe con confianza, sentándose sobre el cadáver oculto.' },
            { time: 'Desenlace', event: 'La Confesión', desc: 'El sonido alucinatorio del corazón enloquece al narrador, forzándolo a confesar su crimen.' }
        ],
        quiz: [
            // 3 de comprensión, 3 de análisis, 2 vocabulario, 2 reflexión (10 questions total)
            { id: 1, type: 'comprensión', q: '¿Qué característica física del anciano obsesiona al narrador?', options: ['Su voz', 'Su ojo de buitre', 'Su reloj de bolsillo', 'Su riqueza'], answer: 1, explanation: 'El narrador menciona explícitamente que no odia al anciano, sino a su "ojo pálido y azul, con una tela sobre él" semejante al de un buitre.' },
            { id: 2, type: 'comprensión', q: '¿Cuántas noches el narrador abre la puerta del anciano antes de matarlo?', options: ['Tres', 'Siete', 'Ocho', 'Ninguna'], answer: 2, explanation: 'Espió durante siete noches, y en la octava ejecutó el asesinato.' },
            { id: 3, type: 'comprensión', q: '¿Dónde esconde el narrador el cuerpo?', options: ['En el jardín', 'En el sótano', 'Bajo las tablas del suelo', 'En la chimenea'], answer: 2, explanation: 'Descuartizó el cuerpo y lo escondió debajo de tres planchas de madera del suelo de la habitación.' },
            { id: 4, type: 'análisis', q: '¿Qué simboliza el latido del corazón al final del relato?', options: ['Un error de la víctima', 'El reloj de la policía', 'La consciencia y culpa del asesino', 'La vida eterna'], answer: 2, explanation: 'El latido representa la abrumadora culpa moral que finalmente destruye la fachada de cordura del asesino.' },
            { id: 5, type: 'análisis', q: 'El narrador intenta constantemente probar al lector que no está loco. Esta técnica literaria se denomina:', options: ['Narrador omnisciente', 'Tercera persona limitada', 'Narrador poco fiable (unreliable narrator)', 'Flujo de consciencia'], answer: 2, explanation: 'Poe utiliza magistralmente un narrador cuya propia defensa de su cordura demuestra exactamente lo contrario, obligando al lector a cuestionar la realidad descrita.' },
            { id: 6, type: 'análisis', q: '¿Qué efecto logra Poe al detallar la lentitud con la que el narrador abre la puerta durante una hora entera?', options: ['Aburrimiento', 'Crear máxima tensión y suspense', 'Mostrar la inteligencia del narrador', 'Describir el entorno'], answer: 1, explanation: 'Ralentizar el tiempo narrativo aumenta drásticamente la tensión psicológica (suspense) en el lector.' },
            { id: 7, type: 'vocabulario', q: 'En el contexto del relato, la palabra "Sagacidad" se refiere a:', options: ['Debilidad', 'Perspicacia o inteligencia aguda', 'Enojo extremo', 'Tristeza'], answer: 1, explanation: 'El narrador se jacta de su "sagacidad" al planear el asesinato, refiriéndose a su extrema inteligencia y cálculo.' },
            { id: 8, type: 'vocabulario', q: '¿Qué significa que el narrador tenía los sentidos "agudizados" o sufría de "hiperestesia"?', options: ['Que era sordo', 'Que podía percibir estímulos sensoriales con una intensidad enfermiza', 'Que no sentía dolor', 'Que veía fantasmas'], answer: 1, explanation: 'Al inicio, afirma que la enfermedad (su locura) había agudizado sus sentidos, permitiéndole oír "cosas del cielo y del infierno".' },
            { id: 9, type: 'reflexión', q: 'Si el anciano no le había hecho ningún mal, ¿por qué el narrador siente la necesidad ineludible de asesinarlo?', options: ['Por dinero', 'Por venganza', 'Por una obsesión irracional e impulso perverso ("El demonio de la perversidad")', 'Fue en defensa propia'], answer: 2, explanation: 'Es un acto motivado por una fijación obsesiva e irracional, la "perversidad", asesinar sin otro motivo que el de sucumbir a un impulso destructivo.' },
            { id: 10, type: 'reflexión', q: '¿Te parece que el narrador se delató por miedo a la policía o por el terror de su propia mente?', options: ['Miedo a la policía', 'El terror incontrolable de su propia mente (culpa/paranoia)', 'Miedo al anciano', 'Miedo a los vecinos'], answer: 1, explanation: 'Los oficiales no sospechaban nada; fue la propia mente del asesino la que construyó el sonido delator, llevándolo a la auto-sabotaje.' }
        ]
    },
    // Adding lightweight structure for the others so the app runs without crashing
    'gato-negro': {
        title: 'El gato negro',
        subtitle: 'La degradación moral y el demonio de la perversidad.',
        summary: 'La historia de un hombre pacífico que, a causa del alcoholismo y la perversidad intrínseca, desciende a un abismo de crueldad y asesinato, siendo finalmente delatado por el mismísimo objeto de su odio: y el muro donde escondió su crimen.',
        themes: ['Alcoholismo', 'Violencia doméstica', 'Superstición', 'Culpa ineludible'],
        videoUrl: 'https://www.youtube.com/embed/kYc7lqX1JzE', // Placeholder
        timeline: [
            { time: 'Infancia', event: 'Amor animal', desc: 'El narrador y su esposa comparten un profundo amor por los animales, especialmente por Plutón, su gato negro.' },
            { time: 'Degradación', event: 'El Alcohol', desc: 'El narrador se vuelve irritable y abusivo. Una noche, arranca un ojo a Plutón y luego lo ahorca.' },
            { time: 'Incendio', event: 'La Marca del Castigo', desc: 'Su casa arde. En un muro queda grabada la silueta de un gato gigante ahorcado.' },
            { time: 'El Segundo Gato', event: 'El Doble', desc: 'Encuentra un gato casi idéntico a Plutón, con una mancha blanca que parece una horca.' },
            { time: 'El Final', event: 'El Emparedamiento', desc: 'Asesina a su esposa en un ataque de ira y la empareda. La policía es guiada al cadáver por el maullido del gato atrapado dentro del muro.' }
        ],
        quiz: [
            // Placeholder minimalist quiz, will expand logic in Quiz component
            { id:1, type:'comprensión', q:'¿Cuál es el nombre del primer gato?', options:['Plutón', 'Apolo', 'Júpiter', 'Saturno'], answer:0, explanation:'Se llamaba Plutón, en referencia al dios romano del inframundo.' }
        ]
    },
    'ligeia': {
        title: 'Ligeia',
        subtitle: 'El triunfo de la voluntad sobre la muerte.',
        summary: 'Una profunda reflexión sobre el amor, la muerte y el poder de la mente. El narrador, adicto al opio, relata su vida con la brillante e inescrutable Ligeia. Tras su muerte, se casa con Lady Rowena, quien también enferma, permitiendo un retorno espectral inaudito.',
        themes: ['La Voluntad Humana', 'Belleza Intelectual', 'Muerte y Resurrección', 'Ilusión y Realidad (Opio)'],
        videoUrl: 'https://www.youtube.com/embed/m45T199HkZk', // Placeholder
        timeline: [
            { time: 'El Pasado', event: 'El Encuentro', desc: 'El narrador conoce a Ligeia en una antigua ciudad junto al Rin. Es poseedora de una belleza "extraña" y un intelecto colosal.' },
            { time: 'Enfermedad', event: 'La Muerte de Ligeia', desc: 'Ligeia enferma. Antes de morir pide que el narrador lea el poema "The Conqueror Worm" y lucha furiosamente contra la muerte.' },
            { time: 'Reubicación', event: 'Matrimonio sin amor', desc: 'El narrador, ahora adicto al opio, compra una abadía inglesa y se casa con Lady Rowena Trevanion.' },
            { time: 'Agonía', event: 'La Muerte de Rowena', desc: 'La habitación pentagonal se llena de sombras y gotas misteriosas. Rowena agoniza y muere lentamente.' },
            { time: 'Resurrección', event: 'El Despertar', desc: 'El cadáver de Rowena se levanta en la madrugada y, al abrir los ojos, revela ser Ligeia renacida.' }
        ],
        quiz: [
            { id:1, type:'comprensión', q:'¿De qué sustancia es adicto el narrador en "Ligeia"?', options:['Ajenjo', 'Láudano/Opio', 'Alcohol', 'Tabaco negro'], answer:1, explanation:'La fuerte adicción al opio pone en duda la veracidad literaria de la resurrección al final del relato.' }
        ]
    }
};
