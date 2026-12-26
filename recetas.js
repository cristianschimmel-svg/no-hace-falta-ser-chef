// Las 72 recetas del libro, por capítulo. t: título, s: bajada, i: ingredientes, p: pasos, c: consejo de Abi.
window.CAPITULOS = [
 {
  "n": "I",
  "name": "Clásicos Argentinos",
  "img": "img/c01.jpg",
  "recipes": [
   {
    "t": "Matambre arrollado",
    "s": "Un clásico de las mesas festivas, elegante y lleno de sabor",
    "i": [
     "1 matambre de ternera limpio (aprox. 1 kg)",
     "3 huevos duros",
     "1 zanahoria",
     "1 morrón",
     "2 dientes de ajo",
     "2 cdas de perejil picado",
     "Sal, pimienta y aceite",
     "Hilo de cocina"
    ],
    "p": [
     "Cris, extendé el matambre sobre la mesada, con el lado de la grasa hacia abajo, y salpimentalo generosamente.",
     "Distribuí sobre la superficie el ajo picado, el perejil, la zanahoria en bastones y el morrón en tiras.",
     "Colocá los huevos duros enteros a lo largo de uno de los extremos: van a quedar en el centro del arrollado cuando lo enrolles.",
     "Enrollá el matambre con firmeza, comenzando por el extremo con los huevos, y atalo con hilo de cocina cada 4 o 5 centímetros para que mantenga la forma.",
     "Sellá el arrollado en una olla con un poco de aceite bien caliente, dorándolo de todos los lados.",
     "Cubrí con agua o caldo, llevá a hervor suave y cociná tapado <b>1 hora y 30 minutos</b>, a fuego bajo.",
     "Dejá enfriar antes de cortar en fetas: así los huevos quedan enteros y el corte se ve prolijo."
    ],
    "c": "Si lo hacés el día anterior y lo cortás frío de la heladera, las fetas quedan mucho más parejas."
   },
   {
    "t": "Carbonada criolla",
    "s": "Un guiso dulce y salado con historia, típico del norte y el litoral",
    "i": [
     "600 g de carne para guiso en cubos",
     "1 cebolla",
     "1 morrón",
     "2 batatas",
     "2 choclos",
     "2 duraznos",
     "400 g de tomate triturado",
     "1 litro de caldo",
     "Sal, pimentón y comino"
    ],
    "p": [
     "Cris, en una olla con aceite, sellá los cubos de carne hasta dorarlos de todos los lados. Retirá y reservá.",
     "En la misma olla, rehogá la cebolla y el morrón picados hasta que estén transparentes.",
     "Sumá el tomate triturado, el pimentón y el comino, y cociná 3 minutos para que se integren los sabores.",
     "Volvé a incorporar la carne, cubrí con caldo y cociná a fuego bajo, tapado, <b>45 minutos</b>.",
     "Agregá la batata en cubos y el choclo en rodajas, y seguí cocinando <b>20 minutos más</b>.",
     "Sobre el final, sumá los duraznos en cubos: le dan a este guiso su característico contraste dulce.",
     "Cociná 10 minutos más, ajustá la sal y serví bien caliente."
    ],
    "c": "Si conseguís duraznos frescos en temporada, el resultado es notablemente mejor que con duraznos en almíbar."
   },
   {
    "t": "Humita en olla",
    "s": "Cremosa, dulzona y con el aroma inconfundible del choclo fresco",
    "i": [
     "8 choclos frescos rallados",
     "1 cebolla",
     "1 morrón",
     "200 g de zapallo",
     "100 g de queso rallado",
     "1 taza de leche",
     "50 g de manteca",
     "Sal, pimentón y albahaca"
    ],
    "p": [
     "Cris, rehogá la cebolla y el morrón picados en una olla con manteca, hasta que estén tiernos.",
     "Agregá el zapallo rallado y cociná 5 minutos, integrando bien.",
     "Sumá el choclo rallado (con su jugo) y una taza de leche, mezclando para que no se pegue.",
     "Cociná a fuego bajo, revolviendo con frecuencia, <b>25-30 minutos</b>, hasta que espese y el choclo pierda el sabor crudo.",
     "Condimentá con sal, pimentón y algunas hojas de albahaca picadas.",
     "Sobre el final, incorporá el queso rallado y mezclá hasta integrar por completo.",
     "Serví bien caliente, en cazuelas individuales si tenés."
    ],
    "c": "Rallar el choclo en vez de procesarlo le da una textura más rústica y tradicional a la humita."
   },
   {
    "t": "Pastel de carne con masa",
    "s": "Como el pastel de papas, pero con una tapa dorada y crocante",
    "i": [
     "2 tapas para tarta",
     "500 g de carne picada",
     "1 cebolla",
     "1 morrón",
     "2 huevos duros",
     "100 g de aceitunas verdes",
     "1 huevo para pintar",
     "Sal, pimentón y comino"
    ],
    "p": [
     "Cris, en una sartén con aceite, rehogá la cebolla y el morrón picados hasta que estén tiernos.",
     "Agregá la carne picada y cociná hasta que cambie de color, condimentando con sal, pimentón y comino.",
     "Dejá enfriar el relleno, y sumá el huevo duro y las aceitunas picadas.",
     "Forrá una tartera con una de las tapas, pinchando la base con un tenedor.",
     "Rellená con la preparación de carne, y cubrí con la segunda tapa, uniendo bien los bordes.",
     "Pintá con huevo batido y hacé un pequeño corte en el centro para que salga el vapor.",
     "Horneá a 200 °C <b>25-30 minutos</b>, hasta que la masa esté dorada."
    ],
    "c": "Dejá reposar 5 minutos antes de cortar: el relleno se asienta y las porciones salen más prolijas."
   },
   {
    "t": "Tamales norteños",
    "s": "Un homenaje a la cocina del norte argentino, envueltos en chala",
    "i": [
     "20 chalas de choclo",
     "500 g de carne picada",
     "1 taza de harina de maíz",
     "1 cebolla",
     "1 morrón",
     "1 litro de caldo",
     "Sal, pimentón y comino",
     "Aceite"
    ],
    "p": [
     "Cris, remojá las chalas en agua caliente durante <b>30 minutos</b> para que se vuelvan flexibles.",
     "En una sartén, rehogá la cebolla y el morrón, agregá la carne y cociná hasta que cambie de color. Condimentá con pimentón y comino.",
     "En otra olla, cociná la harina de maíz con caldo caliente, revolviendo, hasta lograr una masa espesa pero manejable.",
     "Sobre cada chala extendida, colocá una porción de masa, aplastala un poco, y agregá una cucharada del relleno de carne en el centro.",
     "Envolvé la chala cerrando los extremos, formando un paquetito, y atalo con una tira de la misma chala o hilo de cocina.",
     "Cociná los tamales al vapor, o hervidos en agua con sal, <b>40-45 minutos</b>.",
     "Dejá reposar 5 minutos antes de desenvolver y servir."
    ],
    "c": "Si no conseguís chalas frescas, las de choclo congeladas (bien descongeladas) funcionan igual de bien."
   },
   {
    "t": "Locro tradicional",
    "s": "La receta patria por excelencia, de cocción lenta y mucho cariño",
    "i": [
     "500 g de maíz blanco partido",
     "300 g de porotos",
     "500 g de panceta",
     "300 g de carne de cerdo",
     "1 chorizo colorado",
     "1 cebolla",
     "1 morrón",
     "300 g de zapallo",
     "Sal, pimentón y comino"
    ],
    "p": [
     "Cris, dejá el maíz y los porotos en remojo la noche anterior, en recipientes separados.",
     "Al día siguiente, colalos y ponelos en una olla grande con agua fresca, a fuego fuerte hasta romper hervor.",
     "Bajá el fuego a mínimo y cociná tapado, revolviendo con frecuencia para que no se pegue.",
     "Aparte, dorá la panceta en cubos, la carne de cerdo y el chorizo colorado en rodajas.",
     "Incorporá todo a la olla principal, junto con la cebolla, el morrón y el zapallo en cubos.",
     "Cociná a fuego bajo <b>1 hora y 30 minutos</b>, revolviendo cada tanto, hasta lograr una textura cremosa.",
     "Condimentá con sal, pimentón y comino sobre el final, y serví bien caliente."
    ],
    "c": "El locro mejora notablemente de un día para el otro: si podés, hacelo con anticipación."
   }
  ]
 },
 {
  "n": "II",
  "name": "Carne Vacuna",
  "img": "img/c02.jpg",
  "recipes": [
   {
    "t": "Ojo de bife con manteca de hierbas",
    "s": "Un corte noble, cocido a la perfección con un toque final aromático",
    "i": [
     "2 ojos de bife (250 g c/u)",
     "80 g de manteca a temperatura ambiente",
     "2 cdas de perejil, romero y tomillo picados",
     "1 diente de ajo",
     "Sal gruesa y pimienta",
     "2 cdas de aceite"
    ],
    "p": [
     "Cris, sacá los ojos de bife de la heladera al menos 20 minutos antes de cocinar, para que tomen temperatura ambiente.",
     "Mientras tanto, mezclá la manteca blanda con las hierbas picadas y el ajo bien picado, hasta integrar. Formá un cilindro con film y llevalo al freezer para que endurezca.",
     "Salpimentá los bifes generosamente de los dos lados.",
     "Calentá una sartén o plancha bien caliente con un poco de aceite, y sellá los bifes <b>3-4 minutos de cada lado</b> para un punto jugoso.",
     "Retirá del fuego y dejá reposar la carne <b>5 minutos</b> antes de cortar, para que los jugos se redistribuyan.",
     "Cortá una rodaja de la manteca de hierbas y colocala sobre cada bife caliente, para que se derrita lentamente encima."
    ],
    "c": "La manteca de hierbas sobra y se conserva en el freezer hasta un mes: es perfecta para tener siempre a mano."
   },
   {
    "t": "Osobuco al vino tinto",
    "s": "Cocción lenta hasta que la carne se separa del hueso",
    "i": [
     "4 rodajas de osobuco",
     "1 cebolla",
     "1 zanahoria",
     "1 rama de apio",
     "2 dientes de ajo",
     "1 taza de vino tinto",
     "400 g de tomate triturado",
     "500 ml de caldo",
     "3 cdas de harina para sellar"
    ],
    "p": [
     "Cris, pasá las rodajas de osobuco por harina, sacudiendo el exceso.",
     "En una olla con aceite bien caliente, sellá el osobuco de los dos lados hasta dorar. Retirá y reservá.",
     "En la misma olla, rehogá la cebolla, la zanahoria, el apio y el ajo picados, hasta que estén tiernos.",
     "Agregá el vino tinto y dejá reducir a fuego medio durante <b>3-4 minutos</b>, para que se evapore el alcohol.",
     "Sumá el tomate triturado, el caldo y volvé a incorporar el osobuco.",
     "Cociná tapado a fuego bajo <b>1 hora y 45 minutos</b>, hasta que la carne esté tan tierna que se separe del hueso.",
     "Si la salsa quedó muy líquida, dejala reducir unos minutos más destapada antes de servir."
    ],
    "c": "El tuétano del hueso es un manjar: no lo descartes, se puede untar sobre pan tostado."
   },
   {
    "t": "Vacío braseado",
    "s": "Cocción lenta que transforma un corte fibroso en algo increíblemente tierno",
    "i": [
     "1,2 kg de vacío",
     "2 cebollas",
     "2 zanahorias",
     "3 dientes de ajo",
     "1 taza de vino tinto",
     "500 ml de caldo de carne",
     "1 hoja de laurel",
     "Sal, pimienta y aceite"
    ],
    "p": [
     "Cris, salpimentá el vacío generosamente y sellalo en una olla grande con aceite bien caliente, dorándolo de todos los lados.",
     "Retirá la carne y en la misma olla rehogá la cebolla, la zanahoria y el ajo, hasta que tomen color.",
     "Incorporá el vino y dejá reducir 3 minutos.",
     "Volvé a colocar el vacío en la olla, agregá caldo hasta cubrir la mitad de la carne, y sumá la hoja de laurel.",
     "Tapá y cociná a fuego bajo, o en horno a 160 °C, durante <b>2 horas y 30 minutos</b>, dando vuelta la carne a mitad de cocción.",
     "La carne está lista cuando se deshace fácilmente con un tenedor.",
     "Cortá en contra de la fibra y bañá con la salsa de cocción, colada si preferís una textura más fina."
    ],
    "c": "Este corte agradece la paciencia: cuanto más lenta la cocción, más tierno queda el resultado."
   },
   {
    "t": "Colita de cuadril rellena",
    "s": "Un corte jugoso con un relleno sorpresa en cada porción",
    "i": [
     "1 colita de cuadril",
     "100 g de jamón crudo",
     "100 g de queso en fetas",
     "1 morrón asado",
     "150 g de espinaca salteada",
     "Sal, pimienta y aceite",
     "Hilo de cocina"
    ],
    "p": [
     "Cris, hacé un corte a lo largo de la colita de cuadril, sin llegar a separarla del todo, como si la abrieras tipo libro.",
     "Salpimentá el interior y distribuí el jamón crudo, el queso, el morrón asado y la espinaca salteada.",
     "Enrollá la carne sobre sí misma, con firmeza, y atala con hilo de cocina cada pocos centímetros.",
     "Sellá el rollo en una sartén con aceite bien caliente, dorando todos los lados.",
     "Llevá a horno a 190 °C <b>35-40 minutos</b>, hasta que esté cocida a tu gusto.",
     "Dejá reposar 10 minutos antes de cortar, así el relleno no se escapa al primer corte.",
     "Cortá en rodajas de dos dedos de espesor para lucir el relleno."
    ],
    "c": "Atar el rollo bien firme es la clave para que el relleno no se salga durante la cocción."
   },
   {
    "t": "Carré de ternera con papas",
    "s": "Un plato completo, elegante y perfecto para una ocasión especial",
    "i": [
     "1 carré de ternera (aprox. 1,2 kg)",
     "800 g de papas chicas",
     "3 dientes de ajo",
     "2 ramitas de romero fresco",
     "Sal gruesa, pimienta y aceite de oliva"
    ],
    "p": [
     "Cris, precalentá el horno a 200 °C.",
     "Salpimentá el carré generosamente y hacé pequeños cortes en la grasa para insertar láminas de ajo.",
     "En una fuente para horno, distribuí las papas enteras (o cortadas por la mitad si son grandes) con aceite de oliva, sal y romero.",
     "Colocá el carré sobre las papas, con el lado de la grasa hacia arriba.",
     "Horneá <b>50-60 minutos</b>, girando la fuente a mitad de cocción para que se dore parejo.",
     "El carré está en su punto cuando, al pincharlo, el jugo sale ligeramente rosado (para un término medio).",
     "Dejá reposar 10 minutos antes de cortar entre hueso y hueso, y serví con las papas doradas."
    ],
    "c": "Pedile al carnicero que te retire la membrana externa de la grasa, así se dora mejor y queda más crocante."
   },
   {
    "t": "Lomo a la pimienta",
    "s": "El clásico de restaurante, con esa salsa cremosa infaltable",
    "i": [
     "4 medallones de lomo",
     "2 cdas de pimienta en grano machacada",
     "200 ml de crema de leche",
     "50 ml de coñac o brandy (opcional)",
     "1 cebolla chica",
     "Manteca",
     "Sal"
    ],
    "p": [
     "Cris, presioná la pimienta machacada sobre ambos lados de los medallones, junto con un poco de sal.",
     "En una sartén con manteca bien caliente, sellá los medallones <b>3 minutos de cada lado</b> para un punto jugoso. Retirá y reservá.",
     "En la misma sartén, rehogá la cebolla picada bien fina hasta que esté transparente.",
     "Si usás coñac, agregalo ahora con cuidado y dejá que se evapore el alcohol unos segundos (alejate del fuego al hacerlo).",
     "Sumá la crema de leche y cociná a fuego bajo, revolviendo, hasta que espese ligeramente.",
     "Volvé a colocar los medallones en la sartén, apenas un minuto, para que se impregnen de la salsa.",
     "Serví enseguida, bañado con la salsa cremosa de pimienta."
    ],
    "c": "Si no querés usar alcohol, podés reemplazarlo por un chorrito de caldo de carne sin perder mucho sabor."
   }
  ]
 },
 {
  "n": "III",
  "name": "Pollo",
  "img": "img/c03.jpg",
  "recipes": [
   {
    "t": "Pollo relleno al horno",
    "s": "Un plato de domingo, vistoso y lleno de sabor",
    "i": [
     "1 pollo entero deshuesado",
     "200 g de carne picada",
     "1 manzana",
     "50 g de nueces picadas",
     "1 huevo",
     "1/2 taza de pan rallado",
     "Sal, pimienta y hierbas",
     "Hilo de cocina"
    ],
    "p": [
     "Cris, extendé el pollo deshuesado sobre la mesada, con la piel hacia abajo, y salpimentalo por dentro.",
     "En un bowl, mezclá la carne picada con la manzana en cubos chicos, las nueces, el huevo y un poco de pan rallado, hasta integrar.",
     "Distribuí el relleno sobre el pollo extendido, dejando un margen en los bordes.",
     "Enrollá el pollo sobre sí mismo, con cuidado, y atalo con hilo de cocina para que mantenga la forma durante la cocción.",
     "Colocalo en una fuente para horno, con la piel hacia arriba, y condimentá por fuera con sal, pimienta y hierbas.",
     "Horneá a 180 °C <b>1 hora y 15 minutos</b>, hasta que la piel esté dorada y crocante.",
     "Dejá reposar 10 minutos antes de retirar el hilo y cortar en rodajas."
    ],
    "c": "Pedile a tu carnicero que te deshuese el pollo: ahorra muchísimo tiempo y esfuerzo en casa."
   },
   {
    "t": "Pollo a la mostaza y miel",
    "s": "El equilibrio perfecto entre dulce y salado",
    "i": [
     "8 presas de pollo",
     "3 cdas de mostaza",
     "3 cdas de miel",
     "2 dientes de ajo",
     "Jugo de 1 limón",
     "Sal, pimienta y aceite"
    ],
    "p": [
     "Cris, en un bowl, mezclá la mostaza, la miel, el ajo picado, el jugo de limón, sal y pimienta hasta integrar bien.",
     "Pincelá las presas de pollo con esta mezcla, cubriendo bien todos los lados.",
     "Si tenés tiempo, dejalas marinar en la heladera <b>30 minutos</b> o más.",
     "Colocá el pollo en una fuente para horno, con la piel hacia arriba.",
     "Horneá a 190 °C <b>40-45 minutos</b>, pincelando con el jugo de la fuente cada 15 minutos.",
     "El pollo está listo cuando, al pinchar la parte más gruesa con un cuchillo, el jugo sale claro (sin nada de rosado) y, si tenés termómetro de cocina, la temperatura interna llega a 74 °C.",
     "Serví con el jugo de cocción por encima."
    ],
    "c": "Si la salsa se dora demasiado rápido, cubrí la fuente con papel aluminio los últimos 15 minutos."
   },
   {
    "t": "Pollo al disco",
    "s": "El clásico de campo, cocinado a fuego vivo",
    "i": [
     "1 pollo cortado en presas",
     "2 cebollas",
     "1 morrón",
     "2 papas",
     "2 dientes de ajo",
     "400 g de tomate triturado",
     "Sal, pimentón y aceite"
    ],
    "p": [
     "Cris, si tenés disco de arado, calentalo bien con un poco de aceite. Si no, una sartén grande y honda funciona igual.",
     "Sellá las presas de pollo hasta dorarlas de todos los lados. Retirá y reservá.",
     "En el mismo disco, rehogá la cebolla, el morrón y el ajo hasta que estén tiernos.",
     "Agregá el tomate triturado y el pimentón, y cociná 3 minutos.",
     "Volvé a incorporar el pollo, sumá la papa en cubos grandes, y tapá parcialmente.",
     "Cociná a fuego medio-bajo <b>35-40 minutos</b>, revolviendo cada tanto, hasta que el pollo y las papas estén tiernos.",
     "Serví directamente desde el disco, en el centro de la mesa."
    ],
    "c": "Esta receta es ideal para hacer al aire libre, con el disco sobre las brasas de un fuego."
   },
   {
    "t": "Brochettes de pollo marinadas",
    "s": "Coloridas, jugosas y perfectas para compartir",
    "i": [
     "600 g de pechuga de pollo en cubos",
     "1 morrón rojo",
     "1 morrón verde",
     "1 cebolla morada",
     "3 cdas de aceite de oliva",
     "Jugo de 1 limón",
     "Ajo, orégano y pimentón",
     "Palitos para brochette"
    ],
    "p": [
     "Cris, si usás palitos de madera, dejalos en remojo en agua durante 20 minutos para que no se quemen al cocinar.",
     "En un bowl, mezclá el aceite de oliva, el jugo de limón, el ajo picado, el orégano y el pimentón.",
     "Sumá los cubos de pollo a esta marinada y dejalos reposar en la heladera al menos <b>30 minutos</b>.",
     "Cortá los morrones y la cebolla en cubos de tamaño similar al del pollo.",
     "Armá las brochettes alternando pollo, morrón y cebolla.",
     "Cociná en una plancha o parrilla bien caliente, <b>3-4 minutos de cada lado</b>, girando para que se cocinen parejo.",
     "Serví calientes, recién salidas del fuego."
    ],
    "c": "No sobrecargues las brochettes: dejar un poco de espacio entre los trozos ayuda a que se cocinen parejo."
   },
   {
    "t": "Arrollado de pollo",
    "s": "Una alternativa liviana al matambre arrollado clásico",
    "i": [
     "4 filetes de pechuga de pollo fileteados",
     "100 g de jamón cocido",
     "100 g de queso",
     "200 g de espinaca salteada",
     "Sal, pimienta y aceite",
     "Hilo de cocina"
    ],
    "p": [
     "Cris, aplastá los filetes de pollo entre dos hojas de film hasta que queden bien finos y parejos.",
     "Salpimentá cada filete, y colocá encima una feta de jamón, una de queso y un poco de espinaca salteada.",
     "Enrollá cada filete sobre sí mismo, con cuidado de que el relleno no se escape.",
     "Atá cada arrollado con hilo de cocina, o aseguralo con un palillo.",
     "Sellá los arrollados en una sartén con aceite bien caliente, dorando todos los lados.",
     "Bajá el fuego, tapá la sartén y cociná <b>15-18 minutos más</b>, hasta que el pollo esté bien cocido por dentro.",
     "Dejá reposar unos minutos antes de retirar el hilo y cortar en rodajas."
    ],
    "c": "Si el pollo se abre al enrollarlo, un palillo de madera lo sostiene perfectamente durante la cocción."
   },
   {
    "t": "Pollo al curry con arroz",
    "s": "Un plato con onda internacional, fácil de preparar en casa",
    "i": [
     "600 g de pechuga de pollo en cubos",
     "1 cebolla",
     "1 diente de ajo",
     "2 cdas de curry en polvo",
     "200 ml de leche de coco",
     "1 taza de arroz",
     "Sal y aceite"
    ],
    "p": [
     "Cris, en una sartén con aceite, dorá el pollo en cubos hasta que tome color por fuera. Retirá y reservá.",
     "En la misma sartén, rehogá la cebolla y el ajo picados hasta que estén transparentes.",
     "Agregá el curry en polvo y cociná unos segundos, revolviendo, para que libere su aroma (esto se llama 'tostar' la especia).",
     "Sumá la leche de coco y mezclá bien, integrando con el curry.",
     "Volvé a incorporar el pollo, y cociná a fuego bajo <b>15-18 minutos</b>, hasta que la salsa espese ligeramente.",
     "Mientras tanto, herví el arroz en agua con sal según las instrucciones del paquete.",
     "Serví el pollo al curry sobre una cama de arroz blanco."
    ],
    "c": "La cantidad de curry se puede ajustar a gusto: empezá con menos y sumá de a poco si te gusta más picante."
   }
  ]
 },
 {
  "n": "IV",
  "name": "Cerdo",
  "img": "img/c04.jpg",
  "recipes": [
   {
    "t": "Bondiola braseada",
    "s": "Cocción lenta hasta lograr una textura que se deshace",
    "i": [
     "1,2 kg de bondiola de cerdo",
     "2 cebollas",
     "3 dientes de ajo",
     "1 taza de vino blanco",
     "500 ml de caldo",
     "Laurel",
     "Sal, pimienta y aceite"
    ],
    "p": [
     "Cris, salpimentá la bondiola y sellala en una olla con aceite bien caliente, dorando todos los lados.",
     "Retirá la carne y en la misma olla rehogá la cebolla y el ajo hasta que tomen color.",
     "Incorporá el vino blanco y dejá reducir 3 minutos, raspando el fondo de la olla con la cuchara para soltar los sabores dorados.",
     "Volvé a colocar la bondiola, cubrí con caldo hasta la mitad, sumá el laurel y tapá.",
     "Cociná a fuego bajo <b>2 horas</b>, dando vuelta la carne cada 30 minutos.",
     "La bondiola está lista cuando se deshace fácilmente con un tenedor.",
     "Cortá en fetas gruesas y bañá con la salsa de cocción."
    ],
    "c": "Si te sobra salsa, colala y usala para acompañar puré o pastas: es un fondo lleno de sabor."
   },
   {
    "t": "Solomillo de cerdo con salsa de hongos",
    "s": "Un corte magro y tierno, con una salsa cremosa de acompañamiento",
    "i": [
     "2 solomillos de cerdo",
     "300 g de hongos (portobello o de ostra)",
     "1 cebolla chica",
     "200 ml de crema de leche",
     "1/2 taza de caldo",
     "Sal, pimienta y manteca"
    ],
    "p": [
     "Cris, salpimentá los solomillos y sellalos en una sartén con manteca bien caliente, dorando todos los lados, <b>unos 8 minutos en total</b>.",
     "Retirá la carne, cubrila con papel aluminio y dejala reposar mientras preparás la salsa.",
     "En la misma sartén, rehogá la cebolla picada hasta que esté transparente.",
     "Agregá los hongos fileteados y cociná a fuego fuerte hasta que suelten su líquido y se doren.",
     "Sumá un chorrito de caldo y la crema de leche, y cociná a fuego bajo hasta que espese ligeramente.",
     "Cortá los solomillos en medallones y volvé a colocarlos en la sartén, apenas un minuto, para que se impregnen de la salsa.",
     "Serví enseguida, bien caliente."
    ],
    "c": "No sobrecocines el solomillo: es un corte magro que se seca fácilmente si se pasa de punto."
   },
   {
    "t": "Costillas glaseadas",
    "s": "Pegajosas, dulces y con ese brillo que las hace irresistibles",
    "i": [
     "1,5 kg de costillas de cerdo",
     "3 cdas de salsa de soja",
     "3 cdas de miel",
     "2 cdas de salsa barbacoa",
     "2 dientes de ajo",
     "Sal y pimienta"
    ],
    "p": [
     "Cris, precalentá el horno a 160 °C.",
     "Mezclá la salsa de soja, la miel, la salsa barbacoa y el ajo picado en un bowl, para formar el glaseado.",
     "Salpimentá las costillas y colocalas en una fuente cubierta con papel aluminio.",
     "Horneá tapadas <b>1 hora y 45 minutos</b>, para que la carne se ablande bien y empiece a despegarse del hueso.",
     "Retirá el aluminio, pincelá generosamente con el glaseado, y subí la temperatura a 200 °C.",
     "Horneá destapadas <b>20-25 minutos más</b>, pincelando cada 8 minutos, hasta que estén doradas y pegajosas.",
     "Dejá reposar 5 minutos antes de cortar entre hueso y hueso."
    ],
    "c": "Cociná las costillas tapadas primero y destapadas después: así quedan tiernas por dentro y pegajosas por fuera."
   },
   {
    "t": "Cerdo a la cerveza negra",
    "s": "Un guiso con profundidad de sabor gracias al toque amargo de la cerveza",
    "i": [
     "800 g de carne de cerdo en cubos",
     "1 cebolla",
     "2 dientes de ajo",
     "1 botella de cerveza negra",
     "1 cda de azúcar negra",
     "Caldo",
     "Sal, pimienta y aceite"
    ],
    "p": [
     "Cris, en una olla con aceite, sellá los cubos de cerdo hasta dorarlos de todos los lados. Retirá y reservá.",
     "En la misma olla, rehogá la cebolla y el ajo picados hasta que estén tiernos.",
     "Agregá el azúcar negra y dejá que se disuelva ligeramente, para aportar un toque de caramelización.",
     "Incorporá la cerveza negra y dejá reducir a fuego medio durante <b>5 minutos</b>.",
     "Volvé a colocar la carne, cubrí con caldo si hace falta, tapá y cociná a fuego bajo <b>1 hora y 15 minutos</b>.",
     "La salsa se va a ir espesando y tomando un color oscuro característico.",
     "Ajustá la sal y serví bien caliente, con puré o pan para acompañar."
    ],
    "c": "La cerveza negra amarga se suaviza mucho con la cocción larga: no te preocupes si al probarla cruda te parece intensa."
   },
   {
    "t": "Carré de cerdo relleno",
    "s": "Elegante, vistoso y con un relleno que sorprende al cortar",
    "i": [
     "1 carré de cerdo deshuesado",
     "1 manzana",
     "100 g de ciruelas secas",
     "50 g de nueces picadas",
     "Sal, pimienta y hierbas",
     "Hilo de cocina",
     "Aceite"
    ],
    "p": [
     "Cris, hacé un corte a lo largo del carré, tipo libro, sin llegar a separarlo del todo.",
     "Salpimentá el interior y distribuí la manzana en cubos, las ciruelas picadas y las nueces.",
     "Enrollá el carré sobre sí mismo con firmeza, y atalo con hilo de cocina cada pocos centímetros.",
     "Sellá el rollo en una sartén con aceite bien caliente, dorando todos los lados.",
     "Llevá a horno a 180 °C <b>50-55 minutos</b>, hasta que esté bien cocido por dentro.",
     "Dejá reposar 10 minutos antes de cortar, así el relleno se mantiene en su lugar.",
     "Cortá en rodajas gruesas para lucir el relleno de frutas y nueces."
    ],
    "c": "La combinación de manzana y ciruelas secas aporta un dulzor natural que combina muy bien con el cerdo."
   },
   {
    "t": "Medallones de cerdo con reducción de",
    "s": "El clásico maridaje de cerdo y manzana, en versión elegante",
    "i": [
     "4 medallones de bondiola o solomillo de cerdo",
     "2 manzanas",
     "1/2 taza de vino blanco o jugo de manzana",
     "Manteca",
     "Sal, pimienta y canela (opcional)"
    ],
    "p": [
     "Cris, salpimentá los medallones y sellalos en una sartén con manteca bien caliente, <b>4 minutos de cada lado</b>. Retirá y reservá.",
     "En la misma sartén, agregá las manzanas peladas y cortadas en gajos, y salteá hasta que empiecen a dorarse.",
     "Sumá el vino blanco o jugo de manzana, y una pizca de canela si te gusta ese toque.",
     "Dejá reducir a fuego medio <b>5-6 minutos</b>, hasta que la manzana esté tierna y el líquido haya espesado ligeramente.",
     "Volvé a colocar los medallones en la sartén, apenas un minuto, para que se calienten con la salsa.",
     "Serví los medallones con la manzana y su jugo por encima."
    ],
    "c": "Usá manzanas verdes tipo Granny Smith: su acidez equilibra mejor la dulzura de la reducción."
   }
  ]
 },
 {
  "n": "V",
  "name": "Pescados y Mariscos",
  "img": "img/c05.jpg",
  "recipes": [
   {
    "t": "Salmón con costra de hierbas",
    "s": "Elegante y rápido, ideal para una cena especial",
    "i": [
     "4 filetes de salmón",
     "1/2 taza de pan rallado",
     "Perejil, eneldo y ciboulette",
     "1 diente de ajo",
     "Ralladura de limón",
     "Aceite de oliva",
     "Sal y pimienta"
    ],
    "p": [
     "Cris, precalentá el horno a 200 °C.",
     "En un bowl, mezclá el pan rallado con las hierbas picadas, el ajo bien picado, la ralladura de limón y un chorrito de aceite de oliva, hasta lograr una mezcla húmeda y aromática.",
     "Salpimentá los filetes de salmón y colocalos en una fuente para horno, con la piel hacia abajo.",
     "Presioná la mezcla de hierbas sobre la parte superior de cada filete, formando una costra pareja.",
     "Horneá <b>12-15 minutos</b>, según el grosor, hasta que la costra esté dorada y el salmón apenas se despegue con un tenedor.",
     "Serví enseguida, con un gajo de limón al costado."
    ],
    "c": "No te pases del tiempo de cocción: el salmón sigue cociéndose un poco fuera del horno por el calor residual."
   },
   {
    "t": "Trucha a la manteca",
    "s": "Simple, clásica y con ese sabor a manteca dorada tan especial",
    "i": [
     "2 truchas limpias",
     "80 g de manteca",
     "Jugo de 1 limón",
     "1 cda de alcaparras (opcional)",
     "Perejil picado",
     "Sal, pimienta y harina"
    ],
    "p": [
     "Cris, salpimentá las truchas por dentro y por fuera, y pasalas ligeramente por harina.",
     "En una sartén grande con la mitad de la manteca, cociná las truchas <b>4-5 minutos de cada lado</b>, hasta que estén doradas y cocidas por dentro.",
     "Retirá las truchas y reservalas en un plato caliente.",
     "En la misma sartén, agregá el resto de la manteca y dejá que tome un color dorado avellana, sin quemarse.",
     "Retirá del fuego y sumá el jugo de limón y las alcaparras si usás, con cuidado porque puede saltar.",
     "Bañá las truchas con esta manteca dorada y espolvoreá con perejil picado antes de servir."
    ],
    "c": "La manteca 'noisette' (dorada) tiene un sabor a nuez que transforma por completo el plato: vale la pena el paso extra."
   },
   {
    "t": "Paella valenciana sencilla",
    "s": "Una versión casera y accesible del clásico plato español",
    "i": [
     "2 tazas de arroz",
     "300 g de pollo en trozos",
     "200 g de langostinos",
     "200 g de mejillones",
     "1 morrón",
     "1 cebolla",
     "Caldo de pescado o verdura",
     "Azafrán o colorante",
     "Aceite de oliva"
    ],
    "p": [
     "Cris, en una paellera o sartén grande, dorá el pollo con aceite de oliva hasta que tome color. Retirá y reservá.",
     "En la misma sartén, rehogá la cebolla y el morrón picados hasta que estén tiernos.",
     "Agregá el arroz y mezclá bien, dejando que se impregne de los sabores durante 1- 2 minutos.",
     "Sumá el caldo caliente (aproximadamente el doble de volumen que el arroz) y el azafrán, y volvé a incorporar el pollo.",
     "Cociná a fuego medio sin revolver, <b>15 minutos</b>, distribuyendo los langostinos y mejillones sobre la superficie a mitad de cocción.",
     "Los últimos minutos, subí un poco el fuego para lograr el 'socarrat', esa costra dorada en el fondo tan característica.",
     "Dejá reposar 5 minutos antes de servir."
    ],
    "c": "Resistí la tentación de revolver el arroz una vez que agregaste el caldo: eso es lo que permite que se forme el socarrat."
   },
   {
    "t": "Cazuela de mariscos",
    "s": "Un plato de mar reconfortante, ideal para los días fríos",
    "i": [
     "300 g de mejillones",
     "300 g de langostinos",
     "200 g de calamar",
     "1 cebolla",
     "2 dientes de ajo",
     "400 g de tomate triturado",
     "1/2 taza de vino blanco",
     "500 ml de caldo de pescado",
     "Perejil"
    ],
    "p": [
     "Cris, en una cazuela con aceite de oliva, rehogá la cebolla y el ajo picados hasta que estén transparentes.",
     "Agregá el tomate triturado y cociná 5 minutos, hasta que se concentre un poco.",
     "Sumá el vino blanco y dejá reducir 2 minutos.",
     "Incorporá el caldo de pescado y llevá a hervor suave.",
     "Agregá el calamar cortado en anillos y cociná 5 minutos, después sumá los langostinos y los mejillones.",
     "Cociná <b>6-8 minutos más</b>, hasta que los mejillones se abran y los langostinos estén rosados (descartá los mejillones que no se abran).",
     "Espolvoreá con perejil picado y serví bien caliente, con pan para acompañar."
    ],
    "c": "Agregá los mariscos en distintos momentos según su tiempo de cocción: así ninguno queda pasado ni crudo."
   },
   {
    "t": "Rabas con alioli casero",
    "s": "Crocantes por fuera, tiernas por dentro, con una salsa que las acompaña perfecto",
    "i": [
     "500 g de calamar en anillos",
     "1 taza de harina",
     "Sal y pimienta",
     "Aceite para freír",
     "Para el alioli: 1 huevo, 1 diente de ajo, aceite neutro, jugo de limón"
    ],
    "p": [
     "Cris, para el alioli: procesá el huevo con el ajo y una pizca de sal, y andá agregando el aceite en hilo fino mientras procesás, hasta lograr una textura de mayonesa. Sumá jugo de limón a gusto y reservá en la heladera.",
     "Secá bien los anillos de calamar con papel de cocina.",
     "Condimentá la harina con sal y pimienta, y pasá los anillos por ahí, sacudiendo el exceso.",
     "Calentá abundante aceite en una sartén honda a fuego fuerte.",
     "Freí las rabas en tandas pequeñas, <b>1-2 minutos</b>, hasta que estén doradas y crocantes (no te pases de tiempo, o el calamar se pone gomoso).",
     "Escurrí sobre papel de cocina y serví enseguida, bien calientes, acompañadas del alioli."
    ],
    "c": "El calamar se cocina en segundos: freírlo de más es la causa más común de que quede duro."
   },
   {
    "t": "Langostinos al ajillo",
    "s": "Rápidos, aromáticos y perfectos para picar o como entrada",
    "i": [
     "500 g de langostinos pelados",
     "4 dientes de ajo",
     "1 ají picante chico (opcional)",
     "Perejil picado",
     "4 cdas de aceite de oliva",
     "Sal",
     "Pan para acompañar"
    ],
    "p": [
     "Cris, secá bien los langostinos con papel de cocina, y salalos ligeramente.",
     "Calentá una buena cantidad de aceite de oliva en una sartén a fuego medio-alto.",
     "Agregá el ajo fileteado (y el ají si sumás) y cociná unos segundos, hasta que empiece a perfumar, sin que se queme.",
     "Sumá los langostinos y cociná a fuego fuerte <b>2-3 minutos</b>, hasta que tomen un color rosado parejo.",
     "Espolvoreá con perejil picado y retirá del fuego enseguida, para no pasarte de cocción.",
     "Serví inmediatamente, bien calientes, con pan para mojar en el aceite aromatizado."
    ],
    "c": "Los langostinos se cocinan muy rápido: en cuanto se enroscan y toman color rosado, ya están listos."
   }
  ]
 },
 {
  "n": "VI",
  "name": "Guisos y Cazuelas",
  "img": "img/c06.jpg",
  "recipes": [
   {
    "t": "Feijoada",
    "s": "El clásico guiso brasileño de porotos negros y carnes ahumadas",
    "i": [
     "500 g de porotos negros",
     "200 g de panceta ahumada",
     "200 g de costillas de cerdo",
     "1 chorizo ahumado",
     "1 cebolla",
     "3 dientes de ajo",
     "Laurel",
     "Sal y pimienta"
    ],
    "p": [
     "Cris, dejá los porotos negros en remojo la noche anterior.",
     "Al día siguiente, colalos y ponelos en una olla grande con agua fresca y la hoja de laurel, a fuego fuerte hasta romper hervor.",
     "Bajá el fuego y cociná tapado <b>45 minutos</b>, hasta que empiecen a ablandarse.",
     "Aparte, dorá la panceta, las costillas y el chorizo en una sartén, hasta que tomen color.",
     "Incorporá todo a la olla de porotos, junto con la cebolla y el ajo picados.",
     "Cociná a fuego bajo <b>1 hora más</b>, revolviendo cada tanto, hasta que las carnes estén tiernas y el guiso haya espesado.",
     "Ajustá la sal y serví bien caliente, tradicionalmente con arroz blanco."
    ],
    "c": "Cuanto más variedad de carnes ahumadas uses, más profundo va a ser el sabor final del guiso."
   },
   {
    "t": "Cassoulet sencillo",
    "s": "Una versión accesible del clásico guiso francés de porotos blancos",
    "i": [
     "400 g de porotos blancos",
     "200 g de panceta",
     "4 muslos de pollo",
     "1 chorizo",
     "1 cebolla",
     "2 dientes de ajo",
     "400 g de tomate triturado",
     "Caldo",
     "Pan rallado"
    ],
    "p": [
     "Cris, si usás porotos secos, dejalos en remojo la noche anterior y herví hasta que estén tiernos, o usá porotos ya cocidos para acelerar el proceso.",
     "En una cazuela con aceite, dorá la panceta, el pollo y el chorizo hasta que tomen color. Retirá y reservá.",
     "En la misma cazuela, rehogá la cebolla y el ajo picados.",
     "Agregá el tomate triturado y cociná 5 minutos.",
     "Incorporá los porotos, las carnes doradas y caldo hasta cubrir. Cociná tapado a fuego bajo <b>40 minutos</b>.",
     "Espolvoreá pan rallado por encima y llevá a horno fuerte (220 °C) destapado, <b>15-20 minutos</b>, hasta formar una costra dorada.",
     "Serví directamente desde la cazuela."
    ],
    "c": "La costra de pan rallado es la seña de identidad del cassoulet: no te la saltees."
   },
   {
    "t": "Cazuela de cordero",
    "s": "Un guiso con carácter, perfecto para el invierno",
    "i": [
     "1 kg de cordero en trozos",
     "1 cebolla",
     "2 zanahorias",
     "2 dientes de ajo",
     "1 taza de vino tinto",
     "400 g de tomate triturado",
     "Caldo",
     "Romero",
     "Sal y pimienta"
    ],
    "p": [
     "Cris, salpimentá el cordero y sellalo en una olla con aceite bien caliente, dorando todos los lados. Retirá y reservá.",
     "En la misma olla, rehogá la cebolla, la zanahoria y el ajo hasta que estén tiernos.",
     "Agregá el vino tinto y dejá reducir 3-4 minutos.",
     "Sumá el tomate triturado, el caldo, el romero y volvé a incorporar el cordero.",
     "Cociná tapado a fuego bajo <b>1 hora y 30 minutos</b>, hasta que la carne esté muy tierna.",
     "Si la salsa quedó líquida, dejala reducir destapada unos minutos antes de servir.",
     "Acompañá con puré o pan, para aprovechar toda la salsa."
    ],
    "c": "El cordero tiene un sabor intenso: el romero y el vino tinto ayudan a equilibrarlo muy bien."
   },
   {
    "t": "Goulash",
    "s": "El guiso húngaro con el inconfundible sabor del pimentón",
    "i": [
     "800 g de carne para guiso en cubos",
     "2 cebollas",
     "2 morrones",
     "3 cdas de pimentón dulce",
     "1 cdita de comino",
     "400 g de tomate triturado",
     "Caldo",
     "Sal y pimienta"
    ],
    "p": [
     "Cris, en una olla con aceite, sellá los cubos de carne hasta dorarlos. Retirá y reservá.",
     "En la misma olla, rehogá la cebolla y el morrón picados hasta que estén tiernos.",
     "Retirá la olla del fuego un momento y agregá el pimentón, mezclando rápido (así no se quema y amarga).",
     "Volvé al fuego, sumá el tomate triturado, el comino y la carne, con caldo hasta cubrir.",
     "Cociná tapado a fuego bajo <b>1 hora y 30 minutos</b>, revolviendo cada tanto, hasta que la carne esté tierna.",
     "Ajustá la sal y pimienta, y serví bien caliente, tradicionalmente con papas o pan."
    ],
    "c": "Retirá la olla del fuego antes de agregar el pimentón: así evitás que se queme y amargue todo el guiso."
   },
   {
    "t": "Chili con carne",
    "s": "Picante, contundente y perfecto para compartir en una noche fría",
    "i": [
     "600 g de carne picada",
     "1 cebolla",
     "2 dientes de ajo",
     "1 morrón",
     "400 g de porotos rojos cocidos",
     "400 g de tomate triturado",
     "1 cda de comino",
     "1 cdita de ají molido",
     "Sal"
    ],
    "p": [
     "Cris, en una olla con aceite, dorá la carne picada hasta que cambie de color, desarmándola con la cuchara.",
     "Agregá la cebolla, el ajo y el morrón picados, y rehogá hasta que estén tiernos.",
     "Sumá el comino y el ají molido, y cociná unos segundos para que liberen su aroma.",
     "Incorporá el tomate triturado y los porotos escurridos.",
     "Cociná a fuego bajo, semitapado, <b>35-40 minutos</b>, revolviendo cada tanto, hasta que espese.",
     "Ajustá la sal y el picante a gusto, y serví bien caliente, solo o con arroz."
    ],
    "c": "El chili mejora notablemente de un día para el otro: si podés, hacelo con anticipación."
   },
   {
    "t": "Ragú de carne",
    "s": "Una salsa espesa y sabrosa, ideal para acompañar pastas",
    "i": [
     "500 g de carne picada mixta",
     "1 cebolla",
     "1 zanahoria",
     "1 rama de apio",
     "1/2 taza de vino tinto",
     "800 g de tomate triturado",
     "Leche (opcional)",
     "Sal, pimienta y aceite de oliva"
    ],
    "p": [
     "Cris, picá bien fino la cebolla, la zanahoria y el apio (este trío se llama 'sofrito' y es la base de muchas salsas italianas).",
     "En una olla con aceite de oliva, rehogá el sofrito a fuego bajo durante <b>10 minutos</b>, hasta que esté bien tierno.",
     "Subí el fuego, agregá la carne picada y cociná hasta que esté bien dorada.",
     "Sumá el vino tinto y dejá que se evapore el alcohol, unos 3 minutos.",
     "Incorporá el tomate triturado, bajá el fuego al mínimo y cociná <b>1 hora y 30 minutos</b>, revolviendo cada tanto.",
     "Si querés un ragú más suave, agregá un chorrito de leche los últimos 10 minutos de cocción.",
     "Serví sobre pasta fresca, con abundante queso rallado."
    ],
    "c": "Cuanto más lenta la cocción, más profundo el sabor: si tenés tiempo, dejalo cocinar hasta 2 horas a fuego mínimo."
   }
  ]
 },
 {
  "n": "VII",
  "name": "Salsas",
  "img": "img/c07.jpg",
  "recipes": [
   {
    "t": "Demi-glace",
    "s": "La salsa madre de la cocina francesa, base de infinitos platos",
    "i": [
     "1 kg de huesos de ternera",
     "1 cebolla",
     "1 zanahoria",
     "1 rama de apio",
     "2 cdas de extracto de tomate",
     "1/2 taza de vino tinto",
     "2 litros de agua",
     "Laurel"
    ],
    "p": [
     "Cris, precalentá el horno a 200 °C y horneá los huesos con la cebolla, zanahoria y apio en trozos grandes, <b>40 minutos</b>, hasta que estén bien dorados.",
     "Pasá todo a una olla grande, agregá el extracto de tomate, y cubrí con agua fría.",
     "Sumá el vino tinto y la hoja de laurel, y llevá a hervor.",
     "Bajá el fuego a mínimo y cociná, sin tapar, <b>3-4 horas</b>, espumando la superficie de vez en cuando.",
     "Colá el líquido, descartando los sólidos, y volvé a ponerlo al fuego.",
     "Dejá reducir a fuego bajo hasta que tome una consistencia espesa, similar a un jarabe.",
     "Guardala en la heladera o freezer: es la base perfecta para enriquecer salsas de carne."
    ],
    "c": "Este fondo se puede congelar en cubos de hielo, para tener siempre una porción lista para usar."
   },
   {
    "t": "Velouté",
    "s": "Una salsa clásica, suave y aterciopelada",
    "i": [
     "50 g de manteca",
     "50 g de harina",
     "500 ml de caldo (de ave, pescado o verdura)",
     "Sal, pimienta y nuez moscada"
    ],
    "p": [
     "Cris, derretí la manteca en una cacerola a fuego bajo.",
     "Agregá la harina y cociná, revolviendo, <b>1-2 minutos</b>, sin dejar que tome color (esto se llama roux blanco).",
     "Incorporá el caldo caliente de a poco, batiendo sin parar para que no se formen grumos.",
     "Cociná a fuego bajo, revolviendo con frecuencia, <b>10-15 minutos</b>, hasta que espese y quede aterciopelada.",
     "Condimentá con sal, pimienta y una pizca de nuez moscada.",
     "Usala como base para salsas más elaboradas, o para acompañar pollo, pescado o verduras."
    ],
    "c": "Usá caldo caliente (no frío) al incorporarlo evita que se formen grumos en la salsa."
   },
   {
    "t": "Holandesa",
    "s": "La salsa emulsionada por excelencia, ideal para huevos y espárragos",
    "i": [
     "3 yemas",
     "200 g de manteca derretida",
     "1 cda de jugo de limón",
     "Sal y pimienta blanca"
    ],
    "p": [
     "Cris, en un bowl resistente al calor, batí las yemas con una cucharada de agua a baño María, sin que el bowl toque el agua.",
     "Batí constantemente hasta que las yemas espesen y dupliquen su volumen, formando una crema clara (esto lleva 3-4 minutos).",
     "Retirá del fuego y, sin dejar de batir, incorporá la manteca derretida tibia en hilo fino, muy de a poco.",
     "Seguí batiendo hasta lograr una salsa espesa y brillante.",
     "Sumá el jugo de limón, sal y pimienta blanca a gusto.",
     "Usala enseguida: esta salsa no se puede recalentar fácilmente sin que se corte."
    ],
    "c": "Si la salsa se corta, batí una yema nueva aparte y andá incorporando la salsa cortada de a poco: suele recuperarse."
   },
   {
    "t": "Beurre blanc",
    "s": "Una salsa de manteca francesa, suave y ligeramente ácida",
    "i": [
     "100 ml de vino blanco",
     "2 cdas de vinagre de vino blanco",
     "1 chalota o cebolla chica",
     "150 g de manteca fría en cubos",
     "Sal y pimienta"
    ],
    "p": [
     "Cris, en una cacerola chica, cociná la chalota picada con el vino blanco y el vinagre a fuego medio.",
     "Dejá reducir hasta que quede casi seco, apenas 2-3 cucharadas de líquido, <b>unos 8-10 minutos</b>.",
     "Bajá el fuego al mínimo, y empezá a incorporar la manteca fría, un cubo a la vez, batiendo constantemente con un batidor.",
     "Esperá a que cada cubo se derrita e integre antes de agregar el siguiente: esto es lo que forma la emulsión.",
     "Condimentá con sal y pimienta, y colá si preferís una textura más lisa.",
     "Servila enseguida, sobre pescados o vegetales al vapor."
    ],
    "c": "El fuego debe estar bajo todo el tiempo: si se calienta de más, la manteca se derrite del todo y la salsa se corta."
   },
   {
    "t": "Chimichurri casero",
    "s": "El infaltable de cualquier asado argentino",
    "i": [
     "1 taza de perejil picado",
     "4 dientes de ajo",
     "2 cdas de orégano",
     "1/2 taza de aceite",
     "1/4 taza de vinagre",
     "1 cdita de ají molido",
     "Sal y pimienta"
    ],
    "p": [
     "Cris, picá el perejil y el ajo bien finos (cuanto más chiquito, mejor se integra el sabor).",
     "En un frasco o bowl, mezclá el perejil, el ajo, el orégano, el ají molido, sal y pimienta.",
     "Agregá el aceite y el vinagre, y mezclá bien hasta integrar todos los ingredientes.",
     "Dejá reposar al menos <b>1 hora</b> antes de usar, para que los sabores se fusionen (de un día para el otro queda aún mejor).",
     "Guardalo en un frasco cerrado en la heladera, y llevalo a temperatura ambiente antes de servir."
    ],
    "c": "Se conserva perfectamente en la heladera hasta dos semanas, en un frasco bien cerrado."
   },
   {
    "t": "Salsa de pimienta verde",
    "s": "Cremosa e intensa, el complemento ideal para un buen bife",
    "i": [
     "2 cdas de pimienta verde en grano (en salmuera)",
     "1 cebolla chica",
     "50 ml de coñac (opcional)",
     "200 ml de crema de leche",
     "1/2 taza de caldo de carne",
     "30 g de manteca y sal a gusto"
    ],
    "p": [
     "Cris, en una sartén con manteca, rehogá la cebolla picada bien fina hasta que esté transparente.",
     "Agregá la pimienta verde escurrida, machacando algunos granos con el dorso de una cuchara para liberar su aroma.",
     "Si usás coñac, sumalo ahora con cuidado y dejá que se evapore el alcohol, alejándote del fuego al hacerlo.",
     "Incorporá un chorrito de caldo de carne y dejá reducir 2 minutos.",
     "Agregá la crema de leche y cociná a fuego bajo hasta que espese ligeramente.",
     "Ajustá la sal (la pimienta en salmuera ya aporta algo de sal) y serví sobre carnes rojas recién cocidas."
    ],
    "c": "Machacar apenas algunos granos de pimienta libera más sabor sin que la salsa quede demasiado picante."
   }
  ]
 },
 {
  "n": "VIII",
  "name": "Ensaladas y Guarniciones",
  "img": "img/c08.jpg",
  "recipes": [
   {
    "t": "Ensalada Waldorf",
    "s": "Crocante, cremosa y con ese contraste dulce tan característico",
    "i": [
     "2 manzanas verdes",
     "2 ramas de apio",
     "1 taza de nueces",
     "1 taza de uvas",
     "3 cdas de mayonesa",
     "1 cda de jugo de limón",
     "Hojas de lechuga"
    ],
    "p": [
     "Cris, cortá las manzanas en cubos (con cáscara) y rociales enseguida con jugo de limón, para que no se oxiden.",
     "Cortá el apio en rodajas finas, y las uvas por la mitad.",
     "En un bowl, mezclá la manzana, el apio, las uvas y las nueces.",
     "Agregá la mayonesa de a poco, mezclando hasta lograr una consistencia cremosa pero no empapada.",
     "Serví sobre una base de hojas de lechuga, bien fresca."
    ],
    "c": "Si preparás esta ensalada con anticipación, agregá la mayonesa recién antes de servir para que no se aguade."
   },
   {
    "t": "Ensalada Caprese",
    "s": "Simple, fresca y con los colores de la bandera italiana",
    "i": [
     "3 tomates grandes y maduros",
     "250 g de muzzarella fresca (tipo bocconcini)",
     "Hojas de albahaca fresca",
     "Aceite de oliva extra virgen",
     "Sal y pimienta"
    ],
    "p": [
     "Cris, cortá los tomates y la muzzarella en rodajas de grosor similar.",
     "Alterná las rodajas de tomate y muzzarella en un plato, formando un círculo o una fila prolija.",
     "Intercalá hojas de albahaca fresca entre las rodajas.",
     "Condimentá con sal, pimienta y un buen chorro de aceite de oliva extra virgen justo antes de servir.",
     "Esta ensalada se disfruta mejor a temperatura ambiente, no fría de la heladera."
    ],
    "c": "Sacá la muzzarella de la heladera unos 20 minutos antes de servir: a temperatura ambiente su sabor se aprecia mucho más."
   },
   {
    "t": "Ensalada griega",
    "s": "Fresca, salada y con el toque inconfundible del queso feta",
    "i": [
     "2 tomates",
     "1 pepino",
     "1/2 cebolla morada",
     "200 g de queso feta",
     "100 g de aceitunas negras",
     "1 cdita de orégano",
     "3 cdas de aceite de oliva y 1 cda de vinagre"
    ],
    "p": [
     "Cris, cortá los tomates en gajos grandes, el pepino en rodajas gruesas, y la cebolla en pluma fina.",
     "Combiná todo en un bowl, junto con las aceitunas negras.",
     "Cortá el queso feta en cubos grandes y agregalo por encima, sin mezclar demasiado para que no se desarme.",
     "Espolvoreá con orégano seco, y condimentá con aceite de oliva y un chorrito de vinagre.",
     "Serví enseguida, con el queso feta bien visible sobre la ensalada."
    ],
    "c": "A diferencia de otras ensaladas, esta se corta en trozos grandes: es parte de su estilo tradicional."
   },
   {
    "t": "Papas dauphinoise",
    "s": "Un gratinado francés de papas, cremoso y reconfortante",
    "i": [
     "1 kg de papas",
     "300 ml de crema de leche",
     "1 diente de ajo",
     "100 g de queso gruyer rallado",
     "Sal, pimienta y nuez moscada",
     "Manteca"
    ],
    "p": [
     "Cris, precalentá el horno a 180 °C, y enmantecá una fuente para horno, frotándola además con el diente de ajo cortado.",
     "Pelá las papas y cortalas en rodajas bien finas, de no más de 3 milímetros (una mandolina ayuda mucho acá).",
     "Acomodá las papas en capas dentro de la fuente, condimentando cada capa con sal, pimienta y un poco de nuez moscada.",
     "Cubrí con la crema de leche, distribuyéndola de manera pareja entre las capas.",
     "Espolvoreá el queso gruyer por encima.",
     "Horneá <b>50-60 minutos</b>, hasta que las papas estén tiernas al pinchar y la superficie esté dorada.",
     "Dejá reposar 10 minutos antes de servir, para que se asiente."
    ],
    "c": "Cortá las papas bien finas y parejas: es la clave para que el gratinado se cocine uniformemente."
   },
   {
    "t": "Ratatouille",
    "s": "El clásico guiso de vegetales del sur de Francia",
    "i": [
     "1 berenjena",
     "2 zapallitos",
     "1 morrón rojo",
     "2 tomates",
     "1 cebolla",
     "2 dientes de ajo",
     "1 cdita de hierbas provenzales",
     "3 cdas de aceite de oliva"
    ],
    "p": [
     "Cris, cortá todos los vegetales en cubos de tamaño similar.",
     "En una cacerola con aceite de oliva, rehogá la cebolla y el ajo hasta que estén transparentes.",
     "Agregá la berenjena y cociná <b>5 minutos</b>, revolviendo, hasta que empiece a ablandarse.",
     "Sumá el morrón y los zapallitos, y cociná <b>5 minutos más</b>.",
     "Incorporá el tomate picado y las hierbas provenzales, bajá el fuego y tapá.",
     "Cociná a fuego bajo <b>25-30 minutos</b>, revolviendo cada tanto, hasta que todos los vegetales estén tiernos pero conserven su forma.",
     "Serví como plato principal liviano o como acompañamiento de carnes."
    ],
    "c": "Cociná cada vegetal el tiempo justo: agregarlos escalonados evita que algunos queden pasados y otros crudos."
   },
   {
    "t": "Vegetales asados al romero",
    "s": "Una guarnición simple que realza el sabor natural de cada vegetal",
    "i": [
     "2 zanahorias",
     "2 papas",
     "1 batata",
     "1 cebolla morada",
     "2 ramitas de romero fresco",
     "3 cdas de aceite de oliva",
     "Sal gruesa y pimienta a gusto"
    ],
    "p": [
     "Cris, precalentá el horno a 200 °C.",
     "Cortá todos los vegetales en trozos de tamaño similar, para que se cocinen parejo.",
     "Colocalos en una fuente para horno, con aceite de oliva, sal gruesa, pimienta y ramitas de romero fresco.",
     "Mezclá bien con las manos, para que todos los trozos queden cubiertos de aceite.",
     "Horneá <b>35-40 minutos</b>, dando vuelta los vegetales a mitad de cocción, hasta que estén dorados y tiernos al pinchar.",
     "Serví bien calientes, como acompañamiento de cualquier carne o pescado."
    ],
    "c": "No amontones los vegetales en la fuente: si están muy juntos, se cocinan al vapor en vez de dorarse."
   }
  ]
 },
 {
  "n": "IX",
  "name": "Hamburguesas y Sándwiches Gourmet",
  "img": "img/c09.jpg",
  "recipes": [
   {
    "t": "Smash Burger",
    "s": "La técnica que conquistó el mundo: aplastar para lograr más sabor",
    "i": [
     "400 g de carne picada (con buena proporción de grasa)",
     "Sal y pimienta",
     "4 fetas de queso cheddar",
     "Panes de hamburguesa",
     "Cebolla en juliana"
    ],
    "p": [
     "Cris, formá bollitos de carne de unos 100 gramos cada uno, sin compactarlos demasiado.",
     "Calentá una plancha o sartén de hierro bien caliente, casi humeante.",
     "Colocá el bollito de carne sobre la plancha y, con una espátula, aplastalo con fuerza inmediatamente, hasta lograr un disco fino.",
     "Salpimentá enseguida, y dejá cocinar sin mover <b>90 segundos</b>, hasta que se forme una costra bien dorada.",
     "Dala vuelta, colocá el queso encima, y cociná <b>60 segundos más</b>.",
     "Tostá el pan en la misma plancha, y armá con cebolla en juliana y la salsa que prefieras.",
     "Serví enseguida: esta hamburguesa se disfruta recién hecha."
    ],
    "c": "El secreto está en aplastar la carne apenas toca la plancha caliente, no después: eso maximiza la costra dorada."
   },
   {
    "t": "Hamburguesa rellena de cheddar",
    "s": "Una sorpresa fundida en el centro de cada bocado",
    "i": [
     "600 g de carne picada",
     "100 g de queso cheddar en cubos",
     "Sal y pimienta",
     "Panes de hamburguesa",
     "Lechuga y tomate"
    ],
    "p": [
     "Cris, dividí la carne en 8 porciones iguales y aplastá cada una hasta formar un disco fino.",
     "Colocá cubos de queso cheddar en el centro de 4 discos.",
     "Cubrí cada uno con otro disco de carne, sellando bien los bordes para que el queso no se escape.",
     "Salpimentá ambos lados y cociná en una plancha caliente <b>4-5 minutos de cada lado</b>, hasta que estén bien cocidas por dentro.",
     "Dejá reposar 2 minutos antes de servir, para que el queso derretido no se escape al cortar.",
     "Armá en el pan con lechuga, tomate y la salsa que prefieras."
    ],
    "c": "Sellá bien los bordes al armar la hamburguesa: es fundamental para que el queso quede adentro durante la cocción."
   },
   {
    "t": "Hamburguesa con cebolla caramelizada y",
    "s": "Una combinación sofisticada de dulzura y cremosidad",
    "i": [
     "600 g de carne picada",
     "2 cebollas",
     "1 cda de azúcar",
     "150 g de queso brie",
     "Panes de hamburguesa",
     "30 g de manteca"
    ],
    "p": [
     "Cris, para la cebolla caramelizada: cortá las cebollas en pluma y cociná con manteca a fuego bajo, revolviendo cada tanto, <b>25-30 minutos</b>, hasta que estén doradas y bien tiernas.",
     "Sobre el final, agregá el azúcar y cociná 5 minutos más, hasta lograr un color caramelo.",
     "Formá las hamburguesas y cociná en una plancha caliente <b>4 minutos de cada lado</b>.",
     "En los últimos minutos, colocá una feta de brie sobre cada hamburguesa para que empiece a derretirse.",
     "Tostá el pan, y armá con la hamburguesa, el queso derretido y una generosa porción de cebolla caramelizada."
    ],
    "c": "La cebolla caramelizada se puede preparar con anticipación: se conserva bien en la heladera hasta 5 días."
   },
   {
    "t": "Sándwich de bondiola desmenuzada",
    "s": "Carne tierna cocinada a fuego lento, ideal para compartir",
    "i": [
     "1 kg de bondiola de cerdo",
     "1 taza de salsa barbacoa",
     "1 cebolla",
     "500 ml de caldo",
     "Pan tipo baguette o ciabatta",
     "200 g de repollo en juliana (opcional)"
    ],
    "p": [
     "Cris, salpimentá la bondiola y sellala en una olla con aceite bien caliente, dorando todos los lados.",
     "Agregá la cebolla en pluma y un poco de caldo hasta cubrir la mitad de la carne.",
     "Tapá y cociná a fuego bajo <b>2 horas y 30 minutos</b>, hasta que la carne esté tan tierna que se deshaga fácilmente.",
     "Retirá la bondiola y desmenuzala con dos tenedores.",
     "Mezclá la carne desmenuzada con la salsa barbacoa y un poco del jugo de cocción, hasta integrar bien.",
     "Serví sobre pan tostado, con repollo en juliana para sumar frescura y contraste."
    ],
    "c": "Esta preparación se puede hacer con mucha anticipación: la carne desmenuzada se congela perfectamente."
   },
   {
    "t": "Philly Cheesesteak",
    "s": "El sándwich de carne y queso más famoso de Filadelfia",
    "i": [
     "400 g de bife de carne fileteado bien fino",
     "1 cebolla",
     "1 morrón verde",
     "150 g de queso provolone o cheddar",
     "4 panes tipo baguette chicos",
     "Sal y aceite"
    ],
    "p": [
     "Cris, cortá la carne en tiras lo más finas posible (si la ponés unos minutos en el freezer antes, se corta más fácil).",
     "En una plancha o sartén con aceite bien caliente, salteá la cebolla y el morrón en tiras hasta que estén tiernos. Reservá.",
     "En la misma plancha, cociná la carne a fuego fuerte, revolviendo, apenas <b>2-3 minutos</b>, hasta que cambie de color.",
     "Volvé a incorporar la cebolla y el morrón, mezclando con la carne.",
     "Colocá el queso por encima y dejá que se derrita con el calor de la plancha.",
     "Abrí el pan, rellená generosamente con la mezcla de carne y queso, y serví enseguida."
    ],
    "c": "Cortá la carne bien fina: es la clave de este sándwich, cuanto más fina, más rápido se cocina y más tierna queda."
   },
   {
    "t": "Pan brioche para hamburguesas",
    "s": "Suave, ligeramente dulce y con ese brillo dorado característico",
    "i": [
     "500 g de harina",
     "10 g de levadura seca",
     "3 huevos",
     "80 g de azúcar",
     "120 ml de leche tibia",
     "80 g de manteca blanda",
     "1 cdita de sal",
     "Semillas de sésamo"
    ],
    "p": [
     "Cris, disolvé la levadura y el azúcar en la leche tibia, y dejá reposar <b>10 minutos</b> hasta que espume.",
     "En un bowl grande, mezclá la harina y la sal, y agregá la leche con levadura, dos huevos y la manteca blanda.",
     "Amasá <b>10-12 minutos</b>, hasta lograr una masa lisa, suave y elástica.",
     "Dejá levar en un lugar cálido, tapada, <b>1 hora y 30 minutos</b>, o hasta que duplique su tamaño.",
     "Desgasificá y formá bollos parejos, colocándolos en una bandeja separados entre sí.",
     "Dejá levar <b>40 minutos más</b>, pintá con el huevo restante batido, espolvoreá sésamo, y horneá a 180 °C <b>15-18 minutos</b>, hasta que estén bien dorados."
    ],
    "c": "La miga de este pan es mucho más suave que la de un pan común: es lo que caracteriza al estilo brioche."
   }
  ]
 },
 {
  "n": "X",
  "name": "Sin TACC",
  "img": "img/c10.jpg",
  "recipes": [
   {
    "t": "Ñoquis de papa sin TACC",
    "s": "Livianos y esponjosos, sin nada que envidiarle a los tradicionales",
    "i": [
     "1 kg de papas",
     "1 huevo",
     "250 g de harina sin TACC (mezcla apta para pastas)",
     "Sal",
     "Nuez moscada"
    ],
    "p": [
     "Cris, herví las papas con cáscara hasta que estén bien tiernas, <b>25-30 minutos</b>. Escurrilas y pisalas todavía calientes, para que suelten mejor la humedad.",
     "Dejá enfriar el puré ligeramente, y agregá el huevo, la sal y una pizca de nuez moscada.",
     "Incorporá la harina sin TACC de a poco, integrando con las manos hasta formar una masa que no se pegue (puede que necesites algo más o menos harina, según la humedad de las papas).",
     "Formá cilindros finos sobre la mesada enharinada, y cortá los ñoquis del tamaño que prefieras.",
     "Si querés, marcalos con un tenedor para que retengan mejor la salsa.",
     "Herví en agua con sal, y retiralos con espumadera apenas floten en la superficie, <b>1-2 minutos</b>.",
     "Serví con la salsa que más te guste, bien caliente."
    ],
    "c": "Trabajá la masa lo menos posible: cuanto más se amasa, más firmes quedan los ñoquis."
   },
   {
    "t": "Ravioles sin TACC",
    "s": "Una masa apta que no compromete la textura clásica del relleno",
    "i": [
     "300 g de harina sin TACC (mezcla apta para pastas)",
     "3 huevos",
     "1 cdita de goma xántica (si la mezcla no la trae)",
     "Para el relleno: 250 g de ricota, 200 g de espinaca cocida y escurrida, 50 g de queso",
     "rallado"
    ],
    "p": [
     "Cris, en un bowl, mezclá la harina sin TACC con la goma xántica si hace falta.",
     "Hacé un hueco en el centro, agregá los huevos y mezclá desde adentro hacia afuera, hasta formar una masa (va a ser un poco más quebradiza que la masa tradicional, es normal).",
     "Dejá reposar la masa envuelta en film <b>20 minutos</b>.",
     "Mientras tanto, prepará el relleno mezclando ricota escurrida, espinaca cocida y bien exprimida, y queso rallado.",
     "Estirá la masa entre dos papeles manteca (facilita mucho el trabajo con masas sin TACC), lo más fina posible.",
     "Colocá pequeñas porciones de relleno, cubrí con otra capa de masa, y cortá los ravioles presionando bien los bordes para sellarlos.",
     "Herví en agua con sal <b>3-4 minutos</b>, hasta que floten, y serví con la salsa que prefieras."
    ],
    "c": "Trabajá la masa entre papeles manteca: evita que se rompa, ya que las masas sin TACC son más frágiles al estirarlas."
   },
   {
    "t": "Focaccia sin TACC",
    "s": "Esponjosa por dentro, dorada y aromática por fuera",
    "i": [
     "400 g de harina sin TACC (mezcla apta para panificados)",
     "7 g de levadura seca",
     "1 cdita de azúcar",
     "300 ml de agua tibia",
     "4 cdas de aceite de oliva",
     "Romero fresco y sal gruesa"
    ],
    "p": [
     "Cris, disolvé la levadura y el azúcar en el agua tibia, y dejá reposar <b>10 minutos</b> hasta que espume.",
     "En un bowl, mezclá la harina sin TACC con una pizca de sal.",
     "Agregá el agua con levadura y 3 cucharadas de aceite de oliva, mezclando hasta formar una masa (va a quedar más húmeda y pegajosa que una masa tradicional).",
     "Dejá levar tapada en un lugar cálido <b>45-50 minutos</b>.",
     "Con las manos húmedas o aceitadas, extendé la masa en una fuente aceitada, formando hoyitos con los dedos por toda la superficie.",
     "Rociá con más aceite de oliva, espolvoreá romero fresco y sal gruesa.",
     "Horneá a 200 °C <b>20-25 minutos</b>, hasta que esté dorada."
    ],
    "c": "Las masas sin TACC necesitan más hidratación que las tradicionales: si la ves muy seca, sumá una cucharada más de agua."
   },
   {
    "t": "Tarta de verduras sin TACC",
    "s": "Una tapa crocante que no tiene nada que envidiarle a la de trigo",
    "i": [
     "250 g de harina sin TACC (mezcla apta para panificados)",
     "100 g de manteca fría",
     "1 huevo",
     "3-4 cdas de agua fría",
     "Relleno: 1 cebolla, 1 morrón, 1 zapallito, 3 huevos, 100 g de queso rallado"
    ],
    "p": [
     "Cris, para la masa: mezclá la harina sin TACC con la manteca fría cortada en cubos, desarmando con la punta de los dedos hasta lograr una textura arenosa.",
     "Agregá el huevo y agua fría de a poco, hasta formar un bollo (sin amasar de más).",
     "Envolvé en film y llevá a la heladera <b>30 minutos</b>.",
     "Mientras tanto, rehogá la cebolla, el morrón y el zapallito picados hasta que estén tiernos.",
     "Estirá la masa entre dos papeles manteca, y forrá una tartera, pinchando la base.",
     "Distribuí las verduras rehogadas, cubrí con los huevos batidos y el queso rallado.",
     "Horneá a 190 °C <b>30-35 minutos</b>, hasta que esté dorada y firme."
    ],
    "c": "Si la masa se rompe un poco al colocarla en la tartera, no te preocupes: se puede reparar presionando con los dedos."
   },
   {
    "t": "Brownie sin TACC",
    "s": "Húmedo, intenso y nadie va a notar la diferencia",
    "i": [
     "200 g de chocolate para taza",
     "150 g de manteca",
     "1 taza de azúcar",
     "3 huevos",
     "100 g de harina sin TACC (mezcla apta)",
     "3 cdas de cacao amargo",
     "Una pizca de sal"
    ],
    "p": [
     "Cris, precalentá el horno a 180 °C, y forrá un molde rectangular con papel manteca.",
     "Derretí el chocolate junto con la manteca a baño maría o en microondas, en tandas cortas.",
     "Dejá entibiar, y agregá el azúcar, mezclando bien.",
     "Sumá los huevos de a uno, batiendo después de cada uno.",
     "Agregá la harina sin TACC, el cacao y la sal, mezclando solo hasta integrar (no batas de más).",
     "Volcá en el molde y horneá <b>25-30 minutos</b>, hasta que quede húmedo en el centro.",
     "Dejá enfriar antes de cortar en cuadrados."
    ],
    "c": "La harina sin TACC no cambia demasiado la textura de este brownie: la clave sigue siendo no pasarse del tiempo de horneado."
   },
   {
    "t": "Pizza de masa de coliflor",
    "s": "Una base liviana, apta y sorprendentemente sabrosa",
    "i": [
     "1 coliflor mediana",
     "1 huevo",
     "100 g de queso rallado",
     "Orégano y sal",
     "Salsa de tomate y muzzarella para cubrir"
    ],
    "p": [
     "Cris, procesá la coliflor cruda hasta obtener una textura tipo arroz.",
     "Cociná al vapor o en microondas <b>5-6 minutos</b>, hasta que esté tierno.",
     "Dejá enfriar y, sobre un repasador limpio, exprimí con fuerza para sacar todo el líquido posible (este paso es fundamental para que la masa no quede aguada).",
     "En un bowl, mezclá la coliflor exprimida con el huevo, el queso rallado, orégano y sal, hasta formar una masa.",
     "Extendé sobre una bandeja con papel manteca, formando un disco parejo de medio centímetro de espesor.",
     "Horneá a 200 °C <b>20 minutos</b>, hasta que esté dorada y firme.",
     "Cubrí con salsa de tomate y muzzarella, y volvé al horno <b>10 minutos más</b>, hasta que el queso se derrita."
    ],
    "c": "Exprimí bien la coliflor: es el paso más importante, si queda húmeda, la base no se sostiene."
   }
  ]
 },
 {
  "n": "XI",
  "name": "Vegetarianas",
  "img": "img/c11.jpg",
  "recipes": [
   {
    "t": "Risotto de hongos",
    "s": "Cremoso y aterciopelado, el clásico italiano hecho en casa",
    "i": [
     "1 y 1/2 taza de arroz arborio",
     "300 g de hongos (portobello o de ostra)",
     "1 cebolla",
     "1/2 taza de vino blanco",
     "1 litro de caldo de verdura",
     "50 g de queso rallado",
     "30 g de manteca"
    ],
    "p": [
     "Cris, calentá el caldo en una olla aparte y mantenelo tibio durante toda la cocción.",
     "En una sartén con manteca, salteá los hongos fileteados hasta que se doren. Reservá.",
     "En una olla, rehogá la cebolla picada hasta que esté transparente.",
     "Agregá el arroz y tostalo 1-2 minutos, revolviendo, hasta que los granos se vean translúcidos en los bordes.",
     "Incorporá el vino blanco y dejá que se evapore, revolviendo.",
     "Empezá a agregar el caldo caliente de a cucharones, revolviendo constantemente y esperando que se absorba antes de sumar el siguiente, durante <b>18-20 minutos</b>.",
     "Sobre el final, incorporá los hongos salteados, el queso rallado y una nuez de manteca, mezclando hasta lograr una textura cremosa."
    ],
    "c": "Revolver constantemente es lo que libera el almidón del arroz y le da al risotto su textura característica."
   },
   {
    "t": "Lasaña de verduras",
    "s": "Capas de sabor sin necesidad de carne",
    "i": [
     "12 láminas de lasaña",
     "1 berenjena",
     "1 zapallito",
     "1 morrón",
     "500 g de salsa de tomate",
     "Salsa blanca",
     "200 g de queso rallado"
    ],
    "p": [
     "Cris, cortá la berenjena, el zapallito y el morrón en láminas finas, y grillalos en una plancha hasta que estén tiernos y con marcas doradas.",
     "Si las láminas de lasaña necesitan precocción, hervilas según las instrucciones del paquete.",
     "En una fuente para horno, colocá una capa de salsa de tomate, después láminas de lasaña, luego vegetales grillados y un poco de salsa blanca.",
     "Repetí las capas hasta terminar los ingredientes, finalizando con salsa blanca y abundante queso rallado.",
     "Cubrí con papel aluminio y horneá a 190 °C <b>35 minutos</b>.",
     "Retirá el aluminio y horneá <b>10-15 minutos más</b>, hasta que la superficie esté dorada.",
     "Dejá reposar 10 minutos antes de cortar, para que las capas se asienten."
    ],
    "c": "Grillar los vegetales antes de armar la lasaña evita que suelten demasiado líquido durante el horneado."
   },
   {
    "t": "Curry de garbanzos",
    "s": "Especiado, reconfortante y listo en poco tiempo",
    "i": [
     "400 g de garbanzos cocidos",
     "1 cebolla",
     "2 dientes de ajo",
     "1 cda de jengibre rallado",
     "2 cdas de curry en polvo",
     "400 g de tomate triturado",
     "200 ml de leche de coco",
     "Arroz para acompañar"
    ],
    "p": [
     "Cris, en una olla con aceite, rehogá la cebolla, el ajo y el jengibre hasta que estén tiernos y aromáticos.",
     "Agregá el curry en polvo y cociná unos segundos, revolviendo, para que libere su aroma.",
     "Sumá el tomate triturado y cociná 5 minutos.",
     "Incorporá los garbanzos escurridos y la leche de coco, mezclando bien.",
     "Cociná a fuego bajo <b>15-20 minutos</b>, hasta que la salsa espese ligeramente.",
     "Ajustá la sal, y serví sobre arroz blanco bien caliente."
    ],
    "c": "Si preferís un curry más picante, sumá un ají picado junto con el ajo y el jengibre."
   },
   {
    "t": "Moussaka vegetariana",
    "s": "El clásico griego de berenjenas, en versión sin carne",
    "i": [
     "2 berenjenas",
     "400 g de lentejas cocidas",
     "1 cebolla",
     "400 g de tomate triturado",
     "1 cdita de canela",
     "300 ml de salsa blanca",
     "80 g de queso rallado"
    ],
    "p": [
     "Cris, cortá las berenjenas en rodajas, salalas y dejalas reposar <b>20 minutos</b> para que suelten el líquido amargo. Enjuagá y secá bien.",
     "Grillá las rodajas de berenjena en una plancha hasta que estén tiernas y doradas de los dos lados.",
     "En una sartén, rehogá la cebolla, agregá las lentejas y el tomate triturado, y condimentá con una pizca de canela.",
     "Cociná <b>10 minutos</b>, hasta que espese ligeramente.",
     "En una fuente para horno, alterná capas de berenjena grillada y el relleno de lentejas.",
     "Cubrí con salsa blanca y queso rallado.",
     "Horneá a 190 °C <b>30-35 minutos</b>, hasta que la superficie esté dorada."
    ],
    "c": "La pizca de canela es la seña de identidad de este plato: no la omitas, aunque suene poco habitual."
   },
   {
    "t": "Berenjenas a la parmesana",
    "s": "Capas de berenjena, salsa y queso, horneadas hasta gratinar",
    "i": [
     "2 berenjenas grandes",
     "500 g de salsa de tomate",
     "200 g de muzzarella",
     "50 g de queso parmesano rallado",
     "10 hojas de albahaca fresca",
     "3 cdas de aceite de oliva"
    ],
    "p": [
     "Cris, cortá las berenjenas en rodajas de medio centímetro, salalas y dejalas reposar 20 minutos. Enjuagá y secá bien.",
     "Grillá las rodajas en una plancha con un poco de aceite de oliva, hasta que estén doradas de los dos lados.",
     "En una fuente para horno, colocá una capa de salsa de tomate, después berenjenas grilladas, muzzarella y parmesano.",
     "Repetí las capas hasta terminar los ingredientes, finalizando con salsa, muzzarella y parmesano.",
     "Horneá a 190 °C <b>25-30 minutos</b>, hasta que esté bien gratinado y burbujeante.",
     "Dejá reposar 5 minutos, decorá con hojas de albahaca fresca y serví."
    ],
    "c": "Salá la berenjena y dejala reposar es un paso clave: evita que quede amarga y ayuda a que suelte menos aceite al cocinar."
   },
   {
    "t": "Ñoquis de espinaca",
    "s": "Suaves, verdes y con un sabor delicado",
    "i": [
     "500 g de espinaca",
     "250 g de ricota",
     "1 huevo",
     "150 g de harina",
     "Queso rallado",
     "Sal y nuez moscada"
    ],
    "p": [
     "Cris, herví la espinaca hasta que esté tierna, escurrila muy bien (exprimila con las manos para sacar todo el líquido) y picala fina.",
     "En un bowl, mezclá la espinaca con la ricota, el huevo, el queso rallado, sal y una pizca de nuez moscada.",
     "Incorporá la harina de a poco, hasta formar una masa blanda que se pueda manipular (evitá amasarla de más).",
     "Formá cilindros finos sobre la mesada enharinada, y cortá los ñoquis del tamaño que prefieras.",
     "Herví en agua con sal, retirando con espumadera apenas floten, <b>2-3 minutos</b>.",
     "Serví con manteca dorada y salvia, o con la salsa que prefieras."
    ],
    "c": "mucha más harina y los ñoquis quedan pesados. Exprimí muy bien la espinaca: es fundamental. Si queda húmeda, vas a necesitar Exprimí muy bien la espinaca: es fundamental. Si queda húmeda, vas a necesitar Exprimí muy bien la espinaca: es fundamental. Si queda húmeda, vas a necesitar"
   }
  ]
 },
 {
  "n": "XII",
  "name": "Postres",
  "img": "img/c12.jpg",
  "recipes": [
   {
    "t": "Tarta de frutillas con crema pastelera",
    "s": "Fresca, elegante y vistosa para cualquier ocasión",
    "i": [
     "1 base de masa dulce ya horneada",
     "500 g de frutillas",
     "Para la crema pastelera: 500 ml de leche, 4 yemas, 100 g de azúcar, 40 g de maicena, 1",
     "cdita de esencia de vainilla"
    ],
    "p": [
     "Cris, para la crema pastelera: batí las yemas con el azúcar hasta blanquear, y agregá la maicena, mezclando bien.",
     "Calentá la leche con la vainilla hasta que esté a punto de hervir, y volcala sobre las yemas en hilo fino, batiendo sin parar.",
     "Volvé todo a la olla y cociná a fuego bajo, revolviendo constantemente, hasta que espese, <b>5-6 minutos</b>.",
     "Dejá enfriar la crema con film en contacto directo, para que no forme una película en la superficie.",
     "Una vez fría, distribuí la crema pastelera sobre la base de masa ya horneada.",
     "Cortá las frutillas por la mitad y acomodalas prolijamente sobre la crema.",
     "Llevá a la heladera al menos <b>1 hora</b> antes de servir."
    ],
    "c": "Podés pincelar las frutillas con un poco de mermelada de frutilla tibia y colada, para darles un brillo profesional."
   },
   {
    "t": "Rogel",
    "s": "Capas de masa crocante y dulce de leche, coronado con merengue",
    "i": [
     "8 discos de masa para rogel (o masa de hojaldre fina)",
     "1 kg de dulce de leche repostero",
     "4 claras",
     "8 cdas de azúcar"
    ],
    "p": [
     "Cris, si tenés que hornear los discos de masa, pinchalos bien y horneá a 180 °C hasta que estén dorados y crocantes, unos 10-12 minutos cada uno.",
     "Dejá enfriar los discos por completo.",
     "Andá armando la torre, alternando un disco de masa con una capa generosa de dulce de leche, hasta usar todos los discos.",
     "Para el merengue: batí las claras a punto nieve, y agregá el azúcar de a poco, sin dejar de batir, hasta lograr un merengue firme y brillante.",
     "Cubrí toda la torre con el merengue, formando picos decorativos con una espátula.",
     "Dorá el merengue con un soplete de cocina, o unos segundos bajo el grill del horno bien caliente, con mucho cuidado.",
     "Llevá a la heladera antes de servir, para que se asiente."
    ],
    "c": "Armá el rogel con varias horas de anticipación: el reposo ayuda a que las capas se ablanden ligeramente y se corte mejor."
   },
   {
    "t": "Selva Negra",
    "s": "El clásico alemán de chocolate, cerezas y crema",
    "i": [
     "3 discos de bizcochuelo de chocolate",
     "400 g de cerezas (frescas o en almíbar)",
     "500 ml de crema de leche",
     "3 cdas de azúcar",
     "50 g de chocolate rallado",
     "100 ml de almíbar con un toque de licor de cerezas (opcional)"
    ],
    "p": [
     "Cris, si usás cerezas en almíbar, colalas y reservá el líquido para humedecer el bizcochuelo.",
     "Batí la crema de leche bien fría con el azúcar hasta lograr punto chantilly firme.",
     "Humedecé el primer disco de bizcochuelo con el almíbar de cerezas.",
     "Cubrí con una capa de crema chantilly y distribuí cerezas por encima.",
     "Repetí con el segundo disco, humedeciendo, cubriendo con crema y cerezas.",
     "Colocá el último disco, cubrí toda la torta con el resto de la crema, y decorá con chocolate rallado y cerezas enteras.",
     "Llevá a la heladera al menos <b>2 horas</b> antes de servir."
    ],
    "c": "Batí la crema justo antes de usar, bien fría: una crema batida de más se corta y pierde su textura."
   },
   {
    "t": "Torta tres leches",
    "s": "Húmeda, dulce y con ese baño de leches tan característico",
    "i": [
     "1 bizcochuelo esponjoso",
     "1 lata de leche condensada",
     "1 lata de leche evaporada",
     "200 ml de crema de leche",
     "200 ml de crema chantilly para decorar",
     "Canela (opcional)"
    ],
    "p": [
     "Cris, una vez horneado y frío el bizcochuelo, pinchalo por toda la superficie con un tenedor.",
     "Mezclá la leche condensada, la leche evaporada y la crema de leche en un bowl, hasta integrar bien.",
     "Volcá esta mezcla lentamente sobre el bizcochuelo pinchado, de a poco, dejando que se absorba (puede parecer mucho líquido, pero el bizcochuelo lo va a ir tomando).",
     "Llevá a la heladera al menos <b>2 horas</b>, o mejor toda la noche, para que se empape bien.",
     "Antes de servir, cubrí con crema chantilly y, si te gusta, espolvoreá con canela.",
     "Serví bien fría, directamente de la heladera."
    ],
    "c": "Cuanto más tiempo repose en la heladera, más jugosa queda: esta torta mejora notablemente de un día para el otro."
   },
   {
    "t": "Crème brûlée",
    "s": "Cremosa por dentro, con una costra de caramelo crocante arriba",
    "i": [
     "500 ml de crema de leche",
     "5 yemas",
     "80 g de azúcar (más extra para la costra)",
     "1 vaina de vainilla o esencia"
    ],
    "p": [
     "Cris, precalentá el horno a 150 °C.",
     "Calentá la crema de leche con la vainilla, sin dejar que hierva.",
     "Batí las yemas con el azúcar hasta que blanqueen ligeramente.",
     "Incorporá la crema caliente sobre las yemas en hilo fino, batiendo sin parar para que no se cocinen de golpe.",
     "Colá la mezcla y repartila en moldes individuales tipo cazuela.",
     "Cociná a baño maría en el horno <b>35-40 minutos</b>, hasta que el centro tiemble apenas al mover el molde.",
     "Dejá enfriar y llevá a la heladera al menos 2 horas. Justo antes de servir, espolvoreá azúcar por encima y quemala con un soplete de cocina hasta formar una costra dorada y crocante."
    ],
    "c": "El baño maría es indispensable: cocinar la crema directamente en el horno hace que se corte y pierda su textura sedosa."
   },
   {
    "t": "Volcán de chocolate",
    "s": "Por fuera cocido, por dentro un centro líquido que se derrama al cortar",
    "i": [
     "150 g de chocolate semi amargo",
     "150 g de manteca",
     "3 huevos",
     "3 yemas",
     "100 g de azúcar",
     "50 g de harina"
    ],
    "p": [
     "Cris, precalentá el horno a 200 °C, y enmantecá y enhariná 4 moldes individuales.",
     "Derretí el chocolate junto con la manteca a baño maría, hasta lograr una mezcla lisa.",
     "En otro bowl, batí los huevos, las yemas y el azúcar hasta que espesen y blanqueen ligeramente.",
     "Incorporá el chocolate derretido tibio a la mezcla de huevos, integrando con movimientos suaves.",
     "Agregá la harina tamizada, mezclando apenas lo necesario para integrar.",
     "Repartí la mezcla en los moldes y llevá al horno <b>9-11 minutos</b>: los bordes deben estar firmes pero el centro todavía blando al tacto.",
     "Desmoldá inmediatamente y serví enseguida, para lucir el centro líquido al cortar."
    ],
    "c": "El tiempo exacto de horneado es crucial: probá primero con un molde antes de hornear todos, ya que varía según el horno."
   }
  ]
 }
];
