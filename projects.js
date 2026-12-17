// Los textos bilingües se guardan en pares de español e inglés.
const github = 'https://github.com/fedesan2002';
const sources = {js:github+'/Comiqueria-Central-Entrega-Final',react:github+'/comiqueria-central-react'};
const work = [
 {
  id:'booming', group:'dinesys', title:'Booming', kind:['Web comercial','Product website'],
  short:['El sitio que presenta la plataforma de pedidos y cobranzas de Dinesys.','A product site for the Dinesys sales and collections platform.'],
  story:['En una distribuidora, el vendedor toma pedidos en la calle y el equipo administrativo los sigue desde la oficina. Para explicar cómo se conectan esas tareas, organicé la web de Booming alrededor de los dos recorridos.','Sales reps take orders in the field while office staff track them at their desks. I organized the Booming website around these two workflows to show how they connect.'],
  action:['Trabajé en la portada, la galería de pantallas y el acceso a la solicitud de una demo. En celular ajusté el carrusel para que la pantalla de cada función quede junto a su descripción.','I worked on the home page, the screen gallery and the demo request flow. On mobile, I adjusted the carousel to keep each feature next to the screen that illustrates it.'],
  stack:['HTML','CSS','JavaScript','SEO'],
  screens:[['booming-portada.jpg','Escritorio','Desktop'],['booming-celular.jpg','Celular','Mobile']]
 },
 {
  id:'comiqueria',group:'coderhouse',title:'Comiquería Central',kind:['Simulador de compras','Shopping simulator'],
  short:['Un catálogo de manga y cómics con carrito, descuentos e historial de compras simuladas.','A catalog of manga and comics with a cart, discounts and a simulated order history.'],
  story:['Cuando busco un manga, quiero encontrar el tomo que me falta y saber cuánto me sale llevar más de uno. Esa fue la idea detrás de mi proyecto final de JavaScript en Coderhouse.','When I shop for manga, I want to find the volume I’m missing and see what it costs to pick up a few more. That was the idea for my final JavaScript project at Coderhouse.'],
  action:['Cargué el catálogo desde un archivo JSON, agregué filtros y conecté el carrito con el stock. El historial queda guardado en el navegador. También empecé una versión con React y Vite, que por ahora tiene la estructura inicial.','I loaded the catalog from a JSON file, added filters and connected the cart to the available stock. The browser keeps the order history. I also started a React and Vite version, which currently has the initial setup.'],
  stack:['JavaScript','HTML','CSS','JSON','localStorage'],
  repos:[['js','Código JavaScript','JavaScript source'],['react','Base en React','React starter']]
 },
 {
  id:'baristas',group:'coderhouse',title:'Baristas',kind:['Sitio web','Website'],
  short:['Una web para una cafetería de especialidad, con catálogo de granos, blog y reservas.','A specialty coffee shop site with a bean catalog, a blog and a reservations page.'],
  story:['Elegí una cafetería de especialidad para mi proyecto de Desarrollo Web en Coderhouse. Quería que el café fuera protagonista y que la carta y las reservas estuvieran a mano desde cualquier pantalla.','I chose a specialty coffee shop for my Web Development project at Coderhouse. I wanted coffee to take center stage and the menu and reservations to stay easy to reach on any screen.'],
  action:['Organicé los estilos en módulos de Sass y usé Bootstrap para adaptar las páginas. Revisé el menú, la portada y el tamaño de los botones en computadora, tablet y celular.','I split the styles into Sass modules and used Bootstrap for responsive layouts. I checked navigation, the landing page and button sizes on desktop, tablet and mobile.'],
  stack:['HTML','Sass','Bootstrap','JavaScript','SEO'],
  screens:[['baristas.webp','Escritorio','Desktop'],['baristas-tablet.webp','Tablet','Tablet'],['baristas-mobile.webp','Celular','Mobile']]
 },
 {
  id:'rutas',group:'dinesys',title:['Rutas de visita','Visit planner'],kind:['Planificación comercial','Route planning'],
  short:['Un mapa para organizar paradas y seguir las visitas de una jornada de ventas.','A map for planning stops and tracking visits throughout the sales day.'],
  story:['Antes de salir, un vendedor necesita ordenar los clientes que va a visitar. Una vez en la calle, necesita saber a quién le toca ver y qué visitas le quedan pendientes.','Before heading out, sales reps need to put their customers in order. Once on the road, they need to see who’s next and which visits are still pending.'],
  action:['Trabajé en la selección de clientes, el orden de las paradas y el seguimiento sobre el mapa. El tramo activo se distingue de los anteriores y cada visita se puede marcar como realizada u omitida.','I worked on customer selection, stop ordering and progress tracking on the map. The current leg stands out from completed legs, and each visit can be marked as completed or skipped.'],
  stack:['C#','ASP.NET MVC','JavaScript','Google Maps']
 },
 {
  id:'oasis',group:'independiente',title:'Oasis Animal',kind:['Tienda solidaria','Nonprofit store'],
  short:['Una tienda en desarrollo para acompañar el rescate y la adopción de animales.','A nonprofit store in development to support animal rescue and adoption.'],
  story:['Para Oasis Animal trabajé en una tienda que reúne los productos de la organización, la información sobre adopciones y las formas de colaborar.','For Oasis Animal, I worked on a store that brings the organization’s products, adoption information and ways to help together.'],
  action:['Armé el catálogo con filtros y el carrito con consulta por código postal. También trabajé en la administración de productos e imágenes. La versión de prueba permite armar un pedido de consulta sin procesar pagos reales.','I built the filterable catalog and shopping cart with a postal code lookup. I also worked on product and image management. This test version creates order inquiries without processing payments.'],
  stack:['JavaScript','Node.js','Express','SQLite'],
  screens:[['oasis.webp','Ilustración de portada','Cover illustration']]
 },
 {
  id:'reportes',group:'dinesys',title:['Reportes de ventas','Sales reports'],kind:['Visualización de datos','Data visualization'],
  short:['Tablas y gráficos para comparar las ventas de cada integrante del equipo con su objetivo.','Tables and charts for comparing each team member’s sales against their target.'],
  story:['Una tabla permite consultar cifras exactas, pero cuesta detectar de un vistazo qué vendedores están cerca de su objetivo. Para eso trabajé en una vista que combina la tabla con un gráfico.','Tables show exact figures but can make it hard to spot who’s close to a target. I worked on a view that pairs a table with a chart so the team can do both.'],
  action:['Mantuve los mismos colores en la tabla y el gráfico para identificar a cada vendedor. También trabajé en los totales, los filtros y la exportación a Excel.','I kept each sales rep’s color consistent across the table and chart. I also worked on totals, filters and Excel export.'],
  stack:['C#','SQL','Chart.js','ASP.NET MVC','Open XML']
 }
];
const skills = [
 ['HTML5','Estructuré las páginas de Baristas con secciones semánticas y una navegación común para el catálogo, el blog y las reservas.','I structured the Baristas site with semantic sections and shared navigation for its catalog, blog and reservations.','baristas'],
 ['React','Estoy retomando Comiquería Central para aprender React. El repositorio tiene la configuración de Vite y el primer componente de la tienda.','I’m revisiting Comiquería Central to learn React. The repository contains the Vite setup and the first store component.','react'],
 ['C#','En Dinesys uso C# con ASP.NET MVC para procesar los datos que muestran los reportes y conectar el planificador de visitas con el servidor.','At Dinesys I use C# with ASP.NET MVC to prepare report data and connect the visit planner to the server.','rutas'],
 ['JavaScript','En Comiquería Central usé JavaScript para buscar títulos, actualizar el stock y aplicar descuentos según la cantidad de tomos.','In Comiquería Central I used JavaScript to search titles, update stock and apply volume discounts.','comiqueria'],
 [['Desarrollo web','Web development'],'Trabajo en el frontend y el backend. En Dinesys combino JavaScript y ASP.NET MVC en herramientas para ventas. También desarrollo sitios con HTML, CSS y JavaScript.','I work on both the front end and the back end. At Dinesys I combine JavaScript and ASP.NET MVC in sales tools. I also build sites using HTML, CSS and JavaScript.','booming'],
 ['Python','Python fue parte de mi Trayecto de Programador en el CFP N.º 41. Lo usé para practicar lógica, trabajar con datos y resolver ejercicios paso a paso.','Python was part of my programmer training at CFP No. 41. I used it to practice programming logic, work with data and solve exercises step by step.','formacion'],
 [['CSS y Sass','CSS and Sass'],'En Baristas separé los estilos en módulos de Sass para reutilizar colores, componentes y reglas de diseño entre páginas.','In Baristas I split styles into Sass modules to reuse colors, components and layout rules across pages.','baristas'],
 ['Git','Uso Git para registrar los cambios de mis proyectos y GitHub para compartir el código de mis trabajos de Coderhouse.','I use Git to track my work and GitHub to share the source code of my Coderhouse projects.','github'],
 ['SQL','Trabajo con consultas para organizar datos de ventas y alimentar tablas y gráficos que comparan resultados por vendedor.','I work with queries to organize sales data and populate tables and charts comparing each rep’s results.','reportes']
];
const books = [['Kagurabachi',15500],['Dandadan',15500],['Chainsaw Man',15800],['One Piece',15900],['Sakamoto Days',15500]];
const examples = [[82,64,96,75],[95,78,100,89]];
