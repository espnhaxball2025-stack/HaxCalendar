/* =====================================================================
   CONTENIDO DE LOS TROFEOS  ·  el orden de la lista es el de tu pedido
   ---------------------------------------------------------------------
   id         -> identificador interno (no lo cambies, lo usa el mapa)
   nombre     -> título que se ve en el cartel y en la ventana
   imagen     -> ruta del PNG (cambialo y la copa se actualiza sola)
   bot        -> lo que dice HaxBot al abrir el trofeo
   historia   -> texto de historia de la competición
   ediciones  -> ediciones disputadas (texto o número)
   campeones  -> lista: { edicion: "...", campeon: "..." }
   extra      -> información adicional

   Lo que dejes vacío ("" o []) simplemente no se muestra.
   ===================================================================== */
window.TROFEOS = [
  { id: "copa-clasicos",       nombre: "Copa Clásicos",       imagen: "trofeos/copa-clasicos.png",       bot: "Ah, te topaste con la Famosisima Copa Clasicos, igual a nnahh sea cual sea el partido en alguno le va trabado, no te esperes tanto de esa copa, La Gano Boca y el Flamengo, la de flamengo pesa mas que le gano al Real pero bueno", historia: "", ediciones: "", campeones: [], extra: "" },
  { id: "copa-america-big-x3", nombre: "Copa América BIG X3", imagen: "trofeos/copa-america-big-x3.png", bot: "Mmm Copa america no me suena, todavia no se jugo, se juega en Febrero del 2027 y es lo que estaba previsto", historia: "", ediciones: "", campeones: [], extra: "" },
  { id: "eurocopa-big-x3",     nombre: "Eurocopa BIG X3",     imagen: "trofeos/eurocopa-big-x3.png",     bot: "Esta no se toca amigo! No se jugo no se toca, esa es la regla en este museo, se juega a la vez con la Copa America!", historia: "", ediciones: "", campeones: [], extra: "" },
  { id: "finalissima-big-x3",  nombre: "Finalissima BIG X3",  imagen: "trofeos/finalissima-big-x3.png",  bot: "Esta copa es de plastico te estoy avisando! Ni siquiera fue creada 100% Esta es de Plastico porque ni siquiera hay competidores, mas tarde habra", historia: "", ediciones: "", campeones: [], extra: "" },
  { id: "champions",           nombre: "Champions",           imagen: "trofeos/champions.png",           bot: "Que linda copa, Este fue el torneo mas competitivo de EspnHaxball en su tiempo, Inter de Milan gano una, Barcelona gano 4, Real Madrid gano 1 y El PSV Tambien gano 1, hermoso trofeo", historia: "", ediciones: "", campeones: [], extra: "" },
  { id: "europa-league",       nombre: "Europa League",       imagen: "trofeos/europa-league.png",       bot: "Que lindo torneo hasta su intro es preciosa, tienes que escucharla una vez mas jaja, Bueno la gano el Manchester United y el Real Betis, Que la final fue Sevilla vs Real Betis, El Derby Español una locura!", historia: "", ediciones: "", campeones: [], extra: "" },
  { id: "libertadores",        nombre: "Libertadores",        imagen: "trofeos/libertadores.png",        bot: "Hermosa copa, la mejor que hay, todos los clubes sudamericanos sueñan con ganarla pero Boca Juniors ya la levanto 2 Veces, despues le sigue Colo Colo.", historia: "", ediciones: "", campeones: [], extra: "" },
  { id: "sudamericana",        nombre: "Sudamericana",        imagen: "trofeos/sudamericana.png",        bot: "Que hermosa Copa otra vez, Este Torneo lo gano Fluminense por Penales ante Peñarol y tambien lo gano la U Catolica de Chile por Penales ante Lanus.", historia: "", ediciones: "", campeones: [], extra: "" },
  { id: "recopa-sudamericana", nombre: "Recopa Sudamericana", imagen: "trofeos/recopa-sudamericana.png", bot: "Este torneo lo gano Boca ante Fluminense y tambien Colo Colo ganandole a la U catolica", historia: "", ediciones: "", campeones: [], extra: "" },
  { id: "supercopa-europea",   nombre: "Supercopa Europea",   imagen: "trofeos/supercopa-europea.png",   bot: "La Copa la levanto el United ante el Barcelona, El Manchester United no el Leeds ni el West Ham, Tambien lo gano el Real Betis ante el PSV", historia: "", ediciones: "", campeones: [], extra: "" },
  { id: "mundial",             nombre: "Mundial",             imagen: "trofeos/mundial.png",             bot: "La Copa mas importante, la mejor que hay, Una Nacion sueña con esta Copa, La ganaron: Japon,Panama,Peru,Estados Unidos y el mas reciente Argentina, siendo el Primer Campeon del Mundo CAMPEON EN HAXBALL, Estados Unidos, Peru, Panama, Japon no son campeones en la vida real, Argentina rompio ese reto", historia: "", ediciones: "", campeones: [], extra: "" },
  { id: "balon-de-oro",        nombre: "Balón de Oro",        imagen: "trofeos/balon-de-oro.png",        bot: "Que premio, boludo, lo mejor que podes ganar, te metes a la sala y todos discuten por el equipo en el que vas a jugar, Lo ganaron Nagi, Max Verstappen, NNAHH, Polentelme, Superpepe22", historia: "", ediciones: "", campeones: [], extra: "" }
];
