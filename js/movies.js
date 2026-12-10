// movies.js

const movies = [
    {
        "id": "2001-una-odisea-en-el-espacio",
        "title": "2001: Una odisea en el espacio",
        "originalTitle": "2001: A Space Odyssey",
        "poster": "images/2001-una-odisea-en-el-espacio.jpg",
        "director": "Stanley Kubrick",
        "cast": [
            "Keir Dullea",
            "Gary Lockwood",
            "William Sylvester"
        ],
        "year": 1968,
        "duration": 149,
        "country": "Reino Unido, Estados Unidos",
        "genres": [
            "Ciencia ficción",
            "Aventura"
        ],
        "synopsis": "Un misterioso monolito descubierto en la Luna lleva a la humanidad a emprender un viaje hacia Júpiter acompañado por el superordenador HAL 9000.",
        "screenings": []
    },
    {
        "id": "aftersun",
        "title": "Aftersun",
        "originalTitle": "Aftersun",
        "poster": "images/aftersun.jpg",
        "director": "Charlotte Wells",
        "cast": [
            "Paul Mescal",
            "Frankie Corio",
            "Celia Rowlson-Hall"
        ],
        "year": 2022,
        "duration": 101,
        "country": "Reino Unido",
        "genres": [
            "Drama"
        ],
        "synopsis": "Sophie recuerda unas vacaciones que compartió con su padre veinte años atrás, intentando reconciliar al padre que conoció con el hombre que nunca llegó a conocer del todo.",
        "screenings": []
    },
    {
        "id": "akira",
        "title": "Akira",
        "originalTitle": "Akira",
        "poster": "images/akira.jpg",
        "director": "Katsuhiro Ōtomo",
        "cast": [
            "Mitsuo Iwata",
            "Nozomu Sasaki",
            "Mami Koyama"
        ],
        "year": 1988,
        "duration": 124,
        "country": "Japón",
        "genres": [
            "Animación",
            "Ciencia ficción",
            "Acción"
        ],
        "synopsis": "En un Neo-Tokio devastado, un joven motorista desarrolla poderes telequinéticos que amenazan con desatar una catástrofe de proporciones inimaginables.",
        "screenings": []
    },
    {
        "id": "american-beauty",
        "title": "American Beauty",
        "originalTitle": "American Beauty",
        "poster": "images/american-beauty.jpg",
        "director": "Sam Mendes",
        "cast": [
            "Kevin Spacey",
            "Annette Bening",
            "Thora Birch",
            "Mena Suvari"
        ],
        "year": 1999,
        "duration": 122,
        "country": "Estados Unidos",
        "genres": [
            "Drama",
            "Comedia"
        ],
        "synopsis": "Un padre de familia atrapado en una vida aparentemente perfecta atraviesa una crisis de mediana edad que le lleva a cuestionar radicalmente su matrimonio, su trabajo y su propia existencia.",
        "screenings": []
    },
    {
        "id": "apocalypse-now",
        "title": "Apocalypse Now",
        "originalTitle": "Apocalypse Now",
        "poster": "images/apocalypse-now.jpg",
        "director": "Francis Ford Coppola",
        "cast": [
            "Martin Sheen",
            "Marlon Brando",
            "Robert Duvall",
            "Dennis Hopper"
        ],
        "year": 1979,
        "duration": 147,
        "country": "Estados Unidos",
        "genres": [
            "Drama",
            "Bélico"
        ],
        "synopsis": "Durante la guerra de Vietnam, un capitán estadounidense recibe la misión de adentrarse en la jungla y localizar a un coronel que ha perdido el control y actúa por su cuenta.",
        "screenings": []
    },
    {
        "id": "beetlejuice",
        "title": "Bitelchús",
        "originalTitle": "Beetlejuice",
        "poster": "images/beetlejuice.jpg",
        "director": "Tim Burton",
        "cast": [
            "Michael Keaton",
            "Alec Baldwin",
            "Geena Davis",
            "Winona Ryder"
        ],
        "year": 1988,
        "duration": 92,
        "country": "Estados Unidos",
        "genres": [
            "Comedia",
            "Fantasía",
            "Terror"
        ],
        "synopsis": "Una pareja de fantasmas intenta expulsar de su antigua casa a los nuevos habitantes y recurre a Beetlejuice, un excéntrico espíritu especializado en causar problemas.",
        "screenings": []
    },
    {
        "id": "big-fish",
        "title": "Big Fish",
        "originalTitle": "Big Fish",
        "poster": "images/big-fish.jpg",
        "director": "Tim Burton",
        "cast": [
            "Ewan McGregor",
            "Albert Finney",
            "Billy Crudup",
            "Jessica Lange"
        ],
        "year": 2003,
        "duration": 125,
        "country": "Estados Unidos",
        "genres": [
            "Drama",
            "Fantasía",
            "Aventura"
        ],
        "synopsis": "Un hijo intenta descubrir la verdadera historia de su padre, un hombre famoso por contar extraordinarias historias sobre su propia vida.",
        "screenings": [
            {
                "cinema": "Cines Embajadores",
                "date": "2027-01-02",
                "time": "12:00",
                "version": "Doblada al español"
            }
        ]
    },
    {
        "id": "blade-runner",
        "title": "Blade Runner",
        "originalTitle": "Blade Runner",
        "poster": "images/blade-runner.jpg",
        "director": "Ridley Scott",
        "cast": [
            "Harrison Ford",
            "Rutger Hauer",
            "Sean Young",
            "Edward James Olmos"
        ],
        "year": 1982,
        "duration": 117,
        "country": "Estados Unidos, Hong Kong",
        "genres": [
            "Ciencia ficción",
            "Thriller",
            "Neo-noir"
        ],
        "synopsis": "En un futuro distópico, un antiguo policía especializado en perseguir replicantes debe localizar a un grupo de androides que ha regresado ilegalmente a la Tierra.",
        "screenings": []
    },
    {
        "id": "blue-velvet",
        "title": "Terciopelo Azul",
        "originalTitle": "Blue Velvet",
        "poster": "images/blue-velvet.jpg",
        "director": "David Lynch",
        "cast": [
            "Isabella Rossellini",
            "Kyle MacLachlan",
            "Dennis Hopper",
            "Laura Dern"
        ],
        "year": 1986,
        "duration": 120,
        "country": "Estados Unidos",
        "genres": [
            "Drama",
            "Crimen",
            "Thriller",
            "Misterio"
        ],
        "synopsis": "Un joven encuentra una oreja humana en un campo y comienza a investigar un oscuro misterio relacionado con una cantante de club nocturno y un peligroso criminal.",
        "screenings": []
    },
    {
        "id": "casablanca",
        "title": "Casablanca",
        "originalTitle": "Casablanca",
        "poster": "images/casablanca.jpg",
        "director": "Michael Curtiz",
        "cast": [
            "Humphrey Bogart",
            "Ingrid Bergman",
            "Paul Henreid",
            "Claude Rains"
        ],
        "year": 1942,
        "duration": 102,
        "country": "Estados Unidos",
        "genres": [
            "Drama",
            "Romance",
            "Bélico"
        ],
        "synopsis": "En la Casablanca ocupada de la Segunda Guerra Mundial, el dueño de un club nocturno debe elegir entre su amor por una mujer y ayudarla a ella y a su marido, un líder de la resistencia, a escapar de los nazis.",
        "screenings": []
    },
// 10
    {
        "id": "casino",
        "title": "Casino",
        "originalTitle": "Casino",
        "poster": "images/casino.jpg",
        "director": "Martin Scorsese",
        "cast": [
            "Robert De Niro",
            "Sharon Stone",
            "Joe Pesci",
            "James Woods"
        ],
        "year": 1995,
        "duration": 178,
        "country": "Estados Unidos",
        "genres": [
            "Crimen",
            "Drama",
            "Thriller"
        ],
        "synopsis": "En el Las Vegas de los años setenta, Sam 'Ace' Rothstein dirige un casino controlado por la mafia. Su vida se complica cuando llega su viejo amigo Nicky Santoro y aparece Ginger McKenna, una mujer de la que se enamora.",
        "screenings": []
    },
    {
        "id": "centauros-del-desierto",
        "title": "Centauros del desierto",
        "originalTitle": "The Searchers",
        "poster": "images/centauros-del-desierto.jpg",
        "director": "John Ford",
        "cast": [
            "John Wayne",
            "Jeffrey Hunter",
            "Vera Miles",
            "Natalie Wood"
        ],
        "year": 1956,
        "duration": 119,
        "country": "Estados Unidos",
        "genres": [
            "Western",
            "Aventura",
            "Drama"
        ],
        "synopsis": "Tras volver derrotado de la guerra de Secesión, Ethan Edwards emprende una larga persecución de los comanches que han raptado a su sobrina, en compañía de un joven mestizo adoptado por su familia.",
        "screenings": []
    },
    {
        "id": "cinema-paradiso",
        "title": "Cinema Paradiso",
        "originalTitle": "Nuovo Cinema Paradiso",
        "poster": "images/cinema-paradiso.jpg",
        "director": "Giuseppe Tornatore",
        "cast": [
            "Philippe Noiret",
            "Salvatore Cascio",
            "Marco Leonardi",
            "Jacques Perrin"
        ],
        "year": 1988,
        "duration": 155,
        "country": "Italia, Francia",
        "genres": [
            "Drama",
            "Romance"
        ],
        "synopsis": "Un reconocido cineasta recuerda su infancia en un pueblo siciliano, donde nació su pasión por el cine gracias a Alfredo, el proyeccionista del cine local que se convirtió en su mentor y figura paterna.",
        "screenings": []
    },
    {
        "id": "ciudad-de-dios",
        "title": "Ciudad de Dios",
        "originalTitle": "Cidade de Deus",
        "poster": "images/ciudad-de-dios.jpg",
        "director": "Fernando Meirelles, Kátia Lund",
        "cast": [
            "Alexandre Rodrigues",
            "Leandro Firmino",
            "Phellipe Haagensen",
            "Seu Jorge"
        ],
        "year": 2002,
        "duration": 130,
        "country": "Brasil",
        "genres": [
            "Drama",
            "Crimen"
        ],
        "synopsis": "Basada en hechos reales, narra la evolución del crimen organizado en una favela de Río de Janeiro entre los años sesenta y ochenta, a través de los caminos opuestos de dos jóvenes: uno quiere ser fotógrafo y el otro se convierte en un temido capo.",
        "screenings": []
    },
    {
        "id": "con-la-muerte-en-los-talones",
        "title": "Con la muerte en los talones",
        "originalTitle": "North by Northwest",
        "poster": "images/con-la-muerte-en-los-talones.jpg",
        "director": "Alfred Hitchcock",
        "cast": [
            "Cary Grant",
            "Eva Marie Saint",
            "James Mason",
            "Martin Landau"
        ],
        "year": 1959,
        "duration": 136,
        "country": "Estados Unidos",
        "genres": [
            "Intriga",
            "Aventura"
        ],
        "synopsis": "Por un malentendido, un ejecutivo publicitario neoyorquino es confundido con un agente del gobierno por una organización de espías, lo que lo obliga a huir a través de todo el país mientras intenta desentrañar la conspiración.",
        "screenings": []
    },
    {
        "id": "cuenta-conmigo",
        "title": "Cuenta conmigo",
        "originalTitle": "Stand by Me",
        "poster": "images/cuenta-conmigo.jpg",
        "director": "Rob Reiner",
        "cast": [
            "Wil Wheaton",
            "River Phoenix",
            "Corey Feldman",
            "Jerry O'Connell"
        ],
        "year": 1986,
        "duration": 89,
        "country": "Estados Unidos",
        "genres": [
            "Drama",
            "Aventura"
        ],
        "synopsis": "Cuatro amigos de doce años emprenden una excursión por el bosque en busca del cadáver de un chico desaparecido, un viaje que fortalece su amistad y marca el final de su infancia.",
        "screenings": []
    },
    {
        "id": "cuentos-de-tokio",
        "title": "Cuentos de Tokio",
        "originalTitle": "Tôkyô monogatari",
        "poster": "images/cuentos-de-tokio.jpg",
        "director": "Yasujirō Ozu",
        "cast": [
            "Chishū Ryū",
            "Chieko Higashiyama",
            "Setsuko Hara",
            "Sō Yamamura"
        ],
        "year": 1953,
        "duration": 136,
        "country": "Japón",
        "genres": [
            "Drama"
        ],
        "synopsis": "Un matrimonio de ancianos viaja desde su pueblo hasta Tokio para visitar a sus hijos, que apenas tienen tiempo para atenderlos, salvo Noriko, la viuda de su hijo fallecido, que les muestra el afecto que sus propios hijos ya no les dan.",
        "screenings": []
    },
    {
        "id": "delitos-y-faltas",
        "title": "Delitos y faltas",
        "originalTitle": "Crimes and Misdemeanors",
        "poster": "images/delitos-y-faltas.jpg",
        "director": "Woody Allen",
        "cast": [
            "Martin Landau",
            "Woody Allen",
            "Mia Farrow",
            "Anjelica Huston"
        ],
        "year": 1989,
        "duration": 104,
        "country": "Estados Unidos",
        "genres": [
            "Drama",
            "Comedia"
        ],
        "synopsis": "Las vidas de un oftalmólogo que oculta una relación extramatrimonial y de un documentalista idealista frustrado con su matrimonio se entrelazan en una reflexión sobre la moral, la culpa y las decisiones que definen a las personas.",
        "screenings": []
    },
    {
        "id": "dentro-del-laberinto",
        "title": "Dentro del laberinto",
        "originalTitle": "Labyrinth",
        "poster": "images/dentro-del-laberinto.jpg",
        "director": "Jim Henson",
        "cast": [
            "David Bowie",
            "Jennifer Connelly",
            "Toby Froud"
        ],
        "year": 1986,
        "duration": 101,
        "country": "Reino Unido, Estados Unidos",
        "genres": [
            "Fantástico",
            "Aventura",
            "Familiar"
        ],
        "synopsis": "Sarah debe atravesar un laberinto poblado de criaturas fantásticas para rescatar a su hermano pequeño, secuestrado por el rey de los duendes Jareth, en un lugar donde nada es lo que parece.",
        "screenings": [
            {
                "cinema": "Cineteca Madrid",
                "date": "2026-12-27",
                "time": "18:00"
            },
            {
                "cinema": "La Casa Encendida",
                "date": "2026-12-26",
                "time": "20:30"
            }
        ]
    },
    {
        "id": "desafio-total",
        "title": "Desafío total",
        "originalTitle": "Total Recall",
        "poster": "images/desafio-total.jpg",
        "director": "Paul Verhoeven",
        "cast": [
            "Arnold Schwarzenegger",
            "Rachel Ticotin",
            "Sharon Stone",
            "Ronny Cox",
            "Michael Ironside"
        ],
        "year": 1990,
        "duration": 113,
        "country": "Estados Unidos",
        "genres": [
            "Ciencia ficción",
            "Acción",
            "Thriller"
        ],
        "synopsis": "En 2084, Douglas Quaid acude a una empresa que implanta recuerdos para vivir unas vacaciones virtuales en Marte. El procedimiento despierta recuerdos que sugieren que su identidad y su pasado no son lo que parecen.",
        "screenings": []
    },
//20
    {
        "id": "desayuno-con-diamantes",
        "title": "Desayuno con diamantes",
        "originalTitle": "Breakfast at Tiffany's",
        "poster": "images/desayuno-con-diamantes.jpg",
        "director": "Blake Edwards",
        "cast": [
            "Audrey Hepburn",
            "George Peppard",
            "Patricia Neal",
            "Mickey Rooney"
        ],
        "year": 1961,
        "duration": 115,
        "country": "Estados Unidos",
        "genres": [
            "Romance",
            "Comedia",
            "Drama"
        ],
        "synopsis": "Holly Golightly, una joven neoyorquina de vida aparentemente despreocupada y extravagante, entabla una relación con Paul, un escritor recién mudado a su edificio, mientras ambos ocultan sus propias inseguridades y anhelos.",
        "screenings": []
    },
    {
        "id": "dirty-dancing",
        "title": "Dirty Dancing",
        "originalTitle": "Dirty Dancing",
        "poster": "images/dirty-dancing.jpg",
        "director": "Emile Ardolino",
        "cast": [
            "Jennifer Grey",
            "Patrick Swayze",
            "Jerry Orbach",
            "Cynthia Rhodes"
        ],
        "year": 1987,
        "duration": 100,
        "country": "Estados Unidos",
        "genres": [
            "Romance",
            "Drama",
            "Musical"
        ],
        "synopsis": "En el verano de 1963, la joven e inocente Frances 'Baby' Houseman se enamora de Johnny Castle, un profesor de baile de clase trabajadora, en un balneario donde las diferencias sociales complican su romance.",
        "screenings": []
    },
    {
        "id": "donnie-darko",
        "title": "Donnie Darko",
        "originalTitle": "Donnie Darko",
        "poster": "images/donnie-darko.jpg",
        "director": "Richard Kelly",
        "cast": [
            "Jake Gyllenhaal",
            "Jena Malone",
            "Mary McDonnell",
            "Patrick Swayze",
            "Drew Barrymore"
        ],
        "year": 2001,
        "duration": 113,
        "country": "Estados Unidos",
        "genres": [
            "Drama",
            "Ciencia ficción",
            "Misterio",
            "Thriller"
        ],
        "synopsis": "Después de escapar de un extraño accidente, un adolescente comienza a tener visiones de una misteriosa figura con disfraz de conejo que parece conocer el futuro y le empuja hacia una serie de acontecimientos inquietantes.",
        "screenings": []
    },
    {
        "id": "et",
        "title": "E.T.",
        "originalTitle": "E.T. the Extra-Terrestrial",
        "poster": "images/et.jpg",
        "director": "Steven Spielberg",
        "cast": [
            "Henry Thomas",
            "Dee Wallace",
            "Robert MacNaughton",
            "Drew Barrymore"
        ],
        "year": 1982,
        "duration": 115,
        "country": "Estados Unidos",
        "genres": [
            "Ciencia ficción",
            "Familiar",
            "Aventura"
        ],
        "synopsis": "Un extraterrestre queda abandonado en la Tierra cuando su nave despega sin él. Escondido en casa de un niño llamado Elliott, ambos entablan una amistad mientras intentan encontrar la manera de que el pequeño ser regrese a su planeta.",
        "screenings": []
    },
    {
        "id": "el-agente-secreto",
        "title": "El agente secreto",
        "originalTitle": "O Agente Secreto",
        "poster": "images/el-agente-secreto.jpg",
        "director": "Kleber Mendonça Filho",
        "cast": [
            "Wagner Moura",
            "Maria Fernanda Cândido",
            "Gabriel Leone",
            "Carlos Francisco",
            "Alice Carvalho"
        ],
        "year": 2025,
        "duration": 160,
        "country": "Brasil, Francia, Alemania, Países Bajos",
        "genres": [
            "Thriller",
            "Drama"
        ],
        "synopsis": "Brasil, 1977. Marcelo, un especialista en tecnología de unos cuarenta años que está huyendo, regresa a Recife durante la semana del carnaval con la esperanza de reunirse con su hijo, pero descubre que la ciudad está lejos de ser el refugio tranquilo que esperaba.",
        "screenings": []
    },
    {
        "id": "el-apartamento",
        "title": "El apartamento",
        "originalTitle": "The Apartment",
        "poster": "images/el-apartamento.jpg",
        "director": "Billy Wilder",
        "cast": [
            "Jack Lemmon",
            "Shirley MacLaine",
            "Fred MacMurray",
            "Ray Walston"
        ],
        "year": 1960,
        "duration": 125,
        "country": "Estados Unidos",
        "genres": [
            "Comedia",
            "Drama",
            "Romance"
        ],
        "synopsis": "Un modesto empleado de una compañía de seguros asciende en su trabajo prestando su apartamento a sus jefes para sus citas amorosas, hasta que se enamora de la ascensorista del edificio, que resulta ser la amante de uno de ellos.",
        "screenings": []
    },
    {
        "id": "el-bazar-de-las-sorpresas",
        "title": "El bazar de las sorpresas",
        "originalTitle": "The Shop Around the Corner",
        "poster": "images/el-bazar-de-las-sorpresas.jpg",
        "director": "Ernst Lubitsch",
        "cast": [
            "James Stewart",
            "Margaret Sullavan",
            "Frank Morgan",
            "Felix Bressart"
        ],
        "year": 1940,
        "duration": 99,
        "country": "Estados Unidos",
        "genres": [
            "Comedia",
            "Romance"
        ],
        "synopsis": "Dos empleados de una tienda de regalos en Budapest apenas se soportan en el trabajo, sin saber que son, en realidad, los anónimos amantes por correspondencia de los que cada uno se ha enamorado.",
        "screenings": [
            {
                "cinema": "mk2 Cine Paz",
                "date": "2026-12-14",
                "time": "20:00"
            },
            {
                "cinema": "mk2 Palacio de Hielo",
                "date": "2026-12-15",
                "time": "20:00"
            }
        ]
    },
    {
        "id": "el-buscavidas",
        "title": "El buscavidas",
        "originalTitle": "The Hustler",
        "poster": "images/el-buscavidas.jpg",
        "director": "Robert Rossen",
        "cast": [
            "Paul Newman",
            "Jackie Gleason",
            "Piper Laurie",
            "George C. Scott"
        ],
        "year": 1961,
        "duration": 135,
        "country": "Estados Unidos",
        "genres": [
            "Drama"
        ],
        "synopsis": "Eddie Felson, un joven y arrogante jugador de billar, recorre las salas de juego buscando enfrentarse al legendario Gordo de Minnesota para demostrar que es el mejor, mientras su relación con una mujer solitaria pone a prueba su ambición.",
        "screenings": []
    },
    {
        "id": "el-castillo-ambulante",
        "title": "El castillo ambulante",
        "originalTitle": "Hauru no Ugoku Shiro",
        "poster": "images/el-castillo-ambulante.jpg",
        "director": "Hayao Miyazaki",
        "cast": [
            "Chieko Baishō",
            "Takuya Kimura",
            "Akihiro Miwa"
        ],
        "year": 2004,
        "duration": 119,
        "country": "Japón",
        "genres": [
            "Animación",
            "Fantasía",
            "Aventura",
            "Romance"
        ],
        "synopsis": "Sophie, una joven sombrerera, es víctima de una maldición que la convierte en una anciana. En busca de una solución, acaba viviendo en el extraordinario castillo ambulante del misterioso mago Howl.",
        "screenings": []
    },
    {
        "id": "el-chico-y-la-garza",
        "title": "El chico y la garza",
        "originalTitle": "Kimitachi wa Dō Ikiru ka",
        "poster": "images/el-chico-y-la-garza.jpg",
        "director": "Hayao Miyazaki",
        "cast": [
            "Soma Santoki",
            "Masaki Suda",
            "Kō Shibasaki",
            "Aimyon",
            "Yoshino Kimura"
        ],
        "year": 2023,
        "duration": 123,
        "country": "Japón",
        "genres": [
            "Animación",
            "Fantasía",
            "Aventura"
        ],
        "synopsis": "Tras la muerte de su madre, el joven Mahito se muda al campo con su padre. Allí entra en un mundo fantástico guiado por una misteriosa garza gris y comienza un viaje entre vivos y muertos.",
        "screenings": []
    },
//30
    {
        "id": "el-hombre-tranquilo",
        "title": "El hombre tranquilo",
        "originalTitle": "The Quiet Man",
        "poster": "images/el-hombre-tranquilo.jpg",
        "director": "John Ford",
        "cast": [
            "John Wayne",
            "Maureen O'Hara",
            "Barry Fitzgerald",
            "Ward Bond",
            "Victor McLaglen"
        ],
        "year": 1952,
        "duration": 129,
        "country": "Estados Unidos",
        "genres": [
            "Comedia",
            "Drama",
            "Romance"
        ],
        "synopsis": "Un boxeador estadounidense retirado regresa al pueblo irlandés donde nació y se enamora de Mary Kate Danaher, una mujer de fuerte carácter cuyo hermano se opone a su relación.",
        "screenings": []
    },
    {
        "id": "el-maquinista-de-la-general",
        "title": "El maquinista de la General",
        "originalTitle": "The General",
        "poster": "images/el-maquinista-de-la-general.jpg",
        "director": "Buster Keaton, Clyde Bruckman",
        "cast": [
            "Buster Keaton",
            "Marion Mack",
            "Glen Cavender"
        ],
        "year": 1926,
        "duration": 78,
        "country": "Estados Unidos",
        "genres": [
            "Comedia",
            "Acción",
            "Aventura",
            "Drama"
        ],
        "synopsis": "Durante la Guerra Civil estadounidense, un maquinista confederado intenta recuperar su locomotora, robada por espías de la Unión, mientras trata de rescatar también a la mujer que ama.",
        "screenings": []
    },
    {
        "id": "el-silencio-de-los-corderos",
        "title": "El silencio de los corderos",
        "originalTitle": "The Silence of the Lambs",
        "poster": "images/el-silencio-de-los-corderos.jpg",
        "director": "Jonathan Demme",
        "cast": [
            "Jodie Foster",
            "Anthony Hopkins",
            "Scott Glenn",
            "Ted Levine"
        ],
        "year": 1991,
        "duration": 118,
        "country": "Estados Unidos",
        "genres": [
            "Thriller",
            "Crimen",
            "Drama"
        ],
        "synopsis": "Una joven agente del FBI busca la ayuda del brillante y peligroso Hannibal Lecter para atrapar a un asesino en serie conocido como Buffalo Bill.",
        "screenings": []
    },
    {
        "id": "el-septimo-sello",
        "title": "El séptimo sello",
        "originalTitle": "Det sjunde inseglet",
        "poster": "images/el-septimo-sello.jpg",
        "director": "Ingmar Bergman",
        "cast": [
            "Max von Sydow",
            "Gunnar Björnstrand",
            "Bengt Ekerot",
            "Nils Poppe",
            "Bibi Andersson"
        ],
        "year": 1957,
        "duration": 96,
        "country": "Suecia",
        "genres": [
            "Drama",
            "Fantasía",
            "Drama psicológico"
        ],
        "synopsis": "Un caballero que regresa a Suecia tras las Cruzadas se encuentra con la Muerte y consigue aplazar su destino jugando una partida de ajedrez mientras busca respuestas sobre la vida, la muerte y Dios.",
        "screenings": []
    },
    {
        "id": "el-viaje-de-chihiro",
        "title": "El viaje de Chihiro",
        "originalTitle": "Sen to Chihiro no Kamikakushi",
        "poster": "images/el-viaje-de-chihiro.jpg",
        "director": "Hayao Miyazaki",
        "cast": [
            "Rumi Hiiragi",
            "Miyu Irino",
            "Mari Natsuki",
            "Takashi Naitō"
        ],
        "year": 2001,
        "duration": 125,
        "country": "Japón",
        "genres": [
            "Animación",
            "Fantasía",
            "Aventura"
        ],
        "synopsis": "Chihiro entra accidentalmente en un mundo habitado por espíritus después de que sus padres sean transformados en cerdos. Para salvarlos y regresar a casa, deberá trabajar en una misteriosa casa de baños gobernada por la bruja Yubaba.",
        "screenings": []
    },
    {
        "id": "el-viento-se-levanta",
        "title": "El viento se levanta",
        "originalTitle": "Kaze Tachinu",
        "poster": "images/el-viento-se-levanta.jpg",
        "director": "Hayao Miyazaki",
        "cast": [
            "Hideaki Anno",
            "Miori Takimoto",
            "Hidetoshi Nishijima",
            "Masahiko Nishimura"
        ],
        "year": 2013,
        "duration": 126,
        "country": "Japón",
        "genres": [
            "Animación",
            "Drama",
            "Romance"
        ],
        "synopsis": "Jiro Horikoshi sueña con diseñar aviones y acaba convirtiéndose en uno de los ingenieros aeronáuticos más importantes de Japón, mientras vive una historia de amor marcada por la guerra y la enfermedad.",
        "screenings": []
    },
    {
        "id": "fargo",
        "title": "Fargo",
        "originalTitle": "Fargo",
        "poster": "images/fargo.jpg",
        "director": "Joel Coen, Ethan Coen",
        "cast": [
            "Frances McDormand",
            "William H. Macy",
            "Steve Buscemi",
            "Peter Stormare"
        ],
        "year": 1996,
        "duration": 98,
        "country": "Estados Unidos, Reino Unido",
        "genres": [
            "Thriller",
            "Drama",
            "Comedia negra"
        ],
        "synopsis": "Un vendedor de coches endeudado contrata a dos delincuentes para que secuestren a su propia esposa y así sacarle dinero a su suegro, pero el plan se tuerce y desencadena una investigación liderada por una sagaz y embarazada jefa de policía de Minnesota.",
        "screenings": []
    },
    {
        "id": "flores-para-antonio",
        "title": "Flores para Antonio",
        "originalTitle": "Flores para Antonio",
        "poster": "images/flores-para-antonio.jpg",
        "director": "Elena Molina, Isaki Lacuesta",
        "cast": [
            "Alba Flores",
            "Lolita Flores",
            "Rosario Flores"
        ],
        "year": 2025,
        "duration": 98,
        "country": "España",
        "genres": [
            "Documental"
        ],
        "synopsis": "La actriz Alba Flores se adentra en la memoria de su padre, el músico Antonio Flores, fallecido cuando ella tenía ocho años, a través de vídeos caseros, cintas inéditas y entrevistas a familiares y amigos para entender quién fue de verdad.",
        "screenings": []
    },
    {
        "id": "gangs-of-new-york",
        "title": "Gangs of New York",
        "originalTitle": "Gangs of New York",
        "poster": "images/gangs-of-new-york.jpg",
        "director": "Martin Scorsese",
        "cast": [
            "Leonardo DiCaprio",
            "Daniel Day-Lewis",
            "Cameron Diaz",
            "Jim Broadbent"
        ],
        "year": 2002,
        "duration": 169,
        "country": "Estados Unidos",
        "genres": [
            "Drama",
            "Crimen",
            "Historia"
        ],
        "synopsis": "En el Nueva York del siglo XIX, un joven busca vengar la muerte de su padre enfrentándose al poderoso líder de una banda que controla los bajos fondos de Five Points.",
        "screenings": []
    },
    {
        "id": "grease",
        "title": "Grease",
        "originalTitle": "Grease",
        "poster": "images/grease.jpg",
        "director": "Randal Kleiser",
        "cast": [
            "John Travolta",
            "Olivia Newton-John",
            "Stockard Channing",
            "Jeff Conaway"
        ],
        "year": 1978,
        "duration": 110,
        "country": "Estados Unidos",
        "genres": [
            "Musical",
            "Romance",
            "Comedia"
        ],
        "synopsis": "Tras un romántico verano juntos, Sandy y Danny vuelven a encontrarse en el instituto Rydell, donde las diferencias entre sus pandillas y la presión de encajar ponen a prueba su relación entre canciones y coreografías.",
        "screenings": []
    },
//40
    {
        "id": "gremlins",
        "title": "Gremlins",
        "originalTitle": "Gremlins",
        "poster": "images/gremlins.jpg",
        "director": "Joe Dante",
        "cast": [
            "Zach Galligan",
            "Phoebe Cates",
            "Hoyt Axton",
            "Polly Holliday"
        ],
        "year": 1984,
        "duration": 106,
        "country": "Estados Unidos",
        "genres": [
            "Comedia",
            "Fantástico",
            "Terror"
        ],
        "synopsis": "Un padre regala a su hijo un extraño y adorable ser llamado mogwai, adquirido en una tienda de Chinatown, sin saber que incumplir sus tres sencillas normas de cuidado desatará una plaga de criaturas monstruosas en su tranquilo pueblo durante la Navidad.",
        "screenings": [
            {
                "cinema": "mk2 Cine Paz",
                "date": "2026-12-17",
                "time": "20:00"
            },
            {
                "cinema": "mk2 Palacio de Hielo",
                "date": "2026-12-17",
                "time": "20:00"
            }
        ]
    },
    {
        "id": "hamnet",
        "title": "Hamnet",
        "originalTitle": "Hamnet",
        "poster": "images/hamnet.jpg",
        "director": "Chloé Zhao",
        "cast": [
            "Jessie Buckley",
            "Paul Mescal",
            "Jacobi Jupe",
            "Joe Alwyn",
            "Emily Watson",
            "Noah Jupe",
            "David Wilmot"
        ],
        "year": 2025,
        "duration": 119,
        "country": "Reino Unido",
        "genres": [
            "Drama",
            "Biográfico"
        ],
        "synopsis": "La historia de Agnes, la esposa de William Shakespeare, en su lucha por superar la tragedia familiar que irrumpe en su vida, con el telón de fondo de la creación de una de las obras más importantes de Shakespeare.",
        "screenings": []
    },
    {
        "id": "in-the-mood-for-love",
        "title": "Deseando amar",
        "originalTitle": "In the Mood for Love",
        "poster": "images/in-the-mood-for-love.jpg",
        "director": "Wong Kar-wai",
        "cast": [
            "Maggie Cheung",
            "Tony Leung Chiu-wai",
            "Rebecca Pan",
            "Kelly Lai Chen"
        ],
        "year": 2000,
        "duration": 98,
        "country": "Hong Kong, Francia",
        "genres": [
            "Drama",
            "Romance"
        ],
        "synopsis": "En el Hong Kong de 1962, dos vecinos descubren que sus respectivas parejas mantienen una relación y desarrollan entre ellos un vínculo íntimo que nunca llega a convertirse en una relación convencional.",
        "screenings": []
    },
    {
        "id": "isla-de-perros",
        "title": "Isla de perros",
        "originalTitle": "Isle of Dogs",
        "poster": "images/isla-de-perros.jpg",
        "director": "Wes Anderson",
        "cast": [
            "Bryan Cranston",
            "Koyu Rankin",
            "Edward Norton",
            "Bill Murray",
            "Jeff Goldblum"
        ],
        "year": 2018,
        "duration": 101,
        "country": "Estados Unidos, Alemania",
        "genres": [
            "Animación",
            "Aventura",
            "Comedia"
        ],
        "synopsis": "En un futuro Japón, todos los perros son desterrados a una isla de basura. Un niño viaja hasta allí para encontrar a su mascota y acaba contando con la ayuda de una peculiar manada de perros.",
        "screenings": []
    },
    {
        "id": "kill-bill-the-whole-bloody-affair",
        "title": "Kill Bill: The Whole Bloody Affair",
        "originalTitle": "Kill Bill: The Whole Bloody Affair",
        "poster": "images/kill-bill-the-whole-bloody-affair.jpg",
        "director": "Quentin Tarantino",
        "cast": [
            "Uma Thurman",
            "David Carradine",
            "Lucy Liu",
            "Vivica A. Fox"
        ],
        "year": 2004,
        "duration": 247,
        "country": "Estados Unidos",
        "genres": [
            "Acción",
            "Thriller",
            "Artes marciales"
        ],
        "synopsis": "Versión íntegra que fusiona los volúmenes 1 y 2 de 'Kill Bill' en una sola película, tal y como Tarantino la concibió originalmente. La Novia, dada por muerta tras una masacre en su boda, emprende una implacable venganza contra el escuadrón de asesinas y contra Bill, su antiguo jefe y amante.",
        "screenings": []
    },
    {
        "id": "la-grazia",
        "title": "La Grazia",
        "originalTitle": "La Grazia",
        "poster": "images/la-grazia.jpg",
        "director": "Paolo Sorrentino",
        "cast": [
            "Toni Servillo",
            "Anna Ferzetti",
            "Orlando Cinque",
            "Massimo Venturiello"
        ],
        "year": 2025,
        "duration": 133,
        "country": "Italia",
        "genres": [
            "Drama"
        ],
        "synopsis": "Mariano De Santis, presidente de la República Italiana, se enfrenta al final de su mandato y a una difícil decisión política y moral relacionada con la eutanasia.",
        "screenings": []
    },
    {
        "id": "la-la-land",
        "title": "La La Land",
        "originalTitle": "La La Land",
        "poster": "images/la-la-land.jpg",
        "director": "Damien Chazelle",
        "cast": [
            "Emma Stone",
            "Ryan Gosling",
            "John Legend",
            "Rosemarie DeWitt"
        ],
        "year": 2016,
        "duration": 128,
        "country": "Estados Unidos",
        "genres": [
            "Musical",
            "Romance",
            "Drama"
        ],
        "synopsis": "Mia, una aspirante a actriz que trabaja como camarera, y Sebastian, un pianista de jazz que malvive en locales de segunda, se enamoran en Los Ángeles, pero su ambición por triunfar en sus respectivas carreras artísticas pone en riesgo su relación.",
        "screenings": []
    },
    {
        "id": "la-naranja-mecánica",
        "title": "La naranja mecánica",
        "originalTitle": "A Clockwork Orange",
        "poster": "images/la-naranja-mecánica.jpg",
        "director": "Stanley Kubrick",
        "cast": [
            "Malcolm McDowell",
            "Patrick Magee",
            "Michael Bates",
            "Warren Clarke"
        ],
        "year": 1971,
        "duration": 136,
        "country": "Reino Unido, Estados Unidos",
        "genres": [
            "Ciencia ficción",
            "Crimen",
            "Drama"
        ],
        "synopsis": "Alex, líder de una banda de jóvenes violentos, es encarcelado y sometido a un polémico tratamiento experimental destinado a eliminar sus impulsos criminales.",
        "screenings": []
    },
    {
        "id": "la-novia-cadáver",
        "title": "La novia cadáver",
        "originalTitle": "Corpse Bride",
        "poster": "images/la-novia-cadáver.jpg",
        "director": "Tim Burton, Mike Johnson",
        "cast": [
            "Johnny Depp",
            "Helena Bonham Carter",
            "Emily Watson",
            "Tracey Ullman"
        ],
        "year": 2005,
        "duration": 77,
        "country": "Estados Unidos, Reino Unido",
        "genres": [
            "Animación",
            "Fantástico",
            "Musical"
        ],
        "synopsis": "En un pueblo europeo del siglo XIX, el tímido Victor ensaya sus votos de boda en el bosque y, sin querer, despierta a Emily, una misteriosa novia cadáver que lo reclama como su esposo y lo arrastra al mundo de los muertos, mientras su prometida real le espera en el mundo de los vivos.",
        "screenings": []
    },
    {
        "id": "la-princesa-mononoke",
        "title": "La princesa Mononoke",
        "originalTitle": "もののけ姫",
        "poster": "images/la-princesa-mononoke.jpg",
        "director": "Hayao Miyazaki",
        "cast": [
            "Yōji Matsuda",
            "Yuriko Ishida",
            "Yūko Tanaka",
            "Billy Crudup"
        ],
        "year": 1997,
        "duration": 133,
        "country": "Japón",
        "genres": [
            "Animación",
            "Fantasía",
            "Aventura"
        ],
        "synopsis": "El joven Ashitaka viaja hacia el oeste para encontrar una cura a una maldición y queda atrapado en el conflicto entre los habitantes de una ciudad industrial y los espíritus del bosque liderados por la princesa Mononoke.",
        "screenings": []
    },
//50
    {
        "id": "la-princesa-prometida",
        "title": "La princesa prometida",
        "originalTitle": "The Princess Bride",
        "poster": "images/la-princesa-prometida.jpg",
        "director": "Rob Reiner",
        "cast": [
            "Cary Elwes",
            "Robin Wright",
            "Mandy Patinkin",
            "Chris Sarandon"
        ],
        "year": 1987,
        "duration": 98,
        "country": "Estados Unidos",
        "genres": [
            "Aventura",
            "Fantástico",
            "Romance",
            "Comedia"
        ],
        "synopsis": "Un abuelo le lee a sus nieto enfermo el cuento de Westley y Buttercup: tras años buscando fortuna, Westley regresa para casarse con su amada, pero deberá enfrentarse a piratas, gigantes, espadachines y a un malvado príncipe para recuperarla.",
        "screenings": []
    },
    {
        "id": "la-strada",
        "title": "La Strada",
        "originalTitle": "La Strada",
        "poster": "images/la-strada.jpg",
        "director": "Federico Fellini",
        "cast": [
            "Giulietta Masina",
            "Anthony Quinn",
            "Richard Basehart",
            "Aldo Silvani"
        ],
        "year": 1954,
        "duration": 108,
        "country": "Italia",
        "genres": [
            "Drama"
        ],
        "synopsis": "Gelsomina es vendida por su madre a Zampanò, un artista ambulante violento con quien recorre Italia. Su relación se transforma cuando conocen a un alegre equilibrista llamado El Loco.",
        "screenings": []
    },
    {
        "id": "la-vida-es-bella",
        "title": "La vida es bella",
        "originalTitle": "La vita è bella",
        "poster": "images/la-vida-es-bella.jpg",
        "director": "Roberto Benigni",
        "cast": [
            "Roberto Benigni",
            "Nicoletta Braschi",
            "Giorgio Cantarini",
            "Giustino Durano"
        ],
        "year": 1997,
        "duration": 116,
        "country": "Italia",
        "genres": [
            "Comedia",
            "Drama",
            "Bélico"
        ],
        "synopsis": "Guido, un judío italiano de espíritu alegre, conquista a Dora y forma con ella una familia, pero cuando él y su pequeño hijo son deportados a un campo de concentración nazi, recurre a su imaginación para convertir el horror en un juego y así proteger al niño.",
        "screenings": [

        ]
    },
    {
        "id": "ladrón-de-bicicletas",
        "title": "Ladrón de bicicletas",
        "originalTitle": "Ladri di biciclette",
        "poster": "images/ladrón-de-bicicletas.jpg",
        "director": "Vittorio De Sica",
        "cast": [
            "Lamberto Maggiorani",
            "Enzo Staiola",
            "Lianella Carell"
        ],
        "year": 1948,
        "duration": 93,
        "country": "Italia",
        "genres": [
            "Drama",
            "Neorrealismo"
        ],
        "synopsis": "En la Roma de posguerra, Antonio consigue un empleo pegando carteles con la condición de tener una bicicleta, pero se la roban el primer día de trabajo. Junto a su pequeño hijo Bruno, recorre la ciudad tratando de recuperarla antes de perder también su nuevo empleo.",
        "screenings": []
    },
    {
        "id": "lady-bird",
        "title": "Lady Bird",
        "originalTitle": "Lady Bird",
        "poster": "images/lady-bird.jpg",
        "director": "Greta Gerwig",
        "cast": [
            "Saoirse Ronan",
            "Laurie Metcalf",
            "Lucas Hedges",
            "Timothée Chalamet"
        ],
        "year": 2017,
        "duration": 94,
        "country": "Estados Unidos",
        "genres": [
            "Comedia",
            "Drama"
        ],
        "synopsis": "Christine, que prefiere hacerse llamar 'Lady Bird', vive su último año de instituto en Sacramento soñando con escapar a la Costa Este, mientras lidia con una relación intensa y a menudo conflictiva con su madre.",
        "screenings": []
    },
    {
        "id": "las-aventuras-del-principe-ahmed",
        "title": "Las aventuras del príncipe Ahmed",
        "originalTitle": "Die Abenteuer des Prinzen Achmed",
        "poster": "images/las-aventuras-del-principe-ahmed.jpg",
        "director": "Lotte Reiniger",
        "cast": [],
        "year": 1926,
        "duration": 65,
        "country": "Alemania",
        "genres": [
            "Animación",
            "Fantasía",
            "Aventura",
            "Cine mudo"
        ],
        "synopsis": "El príncipe Ahmed emprende un viaje fantástico en el que se enfrenta a un poderoso hechicero y vive aventuras extraordinarias con la ayuda de un caballo mágico, Aladino y la bruja de la Montaña de Fuego.",
        "screenings": [
            {
                "cinema": "La Casa Encendida",
                "date": "2026-12-29",
                "time": "18:00",
                "version": "Sesión musicalizada en directo por VIU (Ro Rapoport y artista invitada)"
            }
        ]
    },
    {
        "id": "lazos-ardientes",
        "title": "Lazos ardientes",
        "originalTitle": "Bound",
        "poster": "images/lazos-ardientes.jpg",
        "director": "Lana Wachowski, Lilly Wachowski",
        "cast": [
            "Jennifer Tilly",
            "Gina Gershon",
            "Joe Pantoliano"
        ],
        "year": 1996,
        "duration": 113,
        "country": "Estados Unidos",
        "genres": [
            "Crimen",
            "Thriller",
            "Romance"
        ],
        "synopsis": "Corky, una expresidiaria, y Violet, la novia de un mafioso, se enamoran y planean robar millones de dólares de dinero de la mafia.",
        "screenings": []
    },
    {
        "id": "le-haine",
        "title": "El odio",
        "originalTitle": "La Haine",
        "poster": "images/la-haine.jpg",
        "director": "Mathieu Kassovitz",
        "cast": [
            "Vincent Cassel",
            "Hubert Koundé",
            "Saïd Taghmaoui"
        ],
        "year": 1995,
        "duration": 98,
        "country": "Francia",
        "genres": [
            "Drama",
            "Crimen",
            "Thriller"
        ],
        "synopsis": "Durante las veinticuatro horas posteriores a un violento enfrentamiento con la policía, tres jóvenes de los suburbios de París afrontan la tensión, la frustración y la violencia de su entorno.",
        "screenings": []
    },
    {
        "id": "los-400-golpes",
        "title": "Los 400 golpes",
        "originalTitle": "Les quatre cents coups",
        "poster": "images/los-400-golpes.jpg",
        "director": "François Truffaut",
        "cast": [
            "Jean-Pierre Léaud",
            "Claire Maurier",
            "Albert Rémy",
            "Guy Decomble"
        ],
        "year": 1959,
        "duration": 99,
        "country": "Francia",
        "genres": [
            "Drama"
        ],
        "synopsis": "Antoine Doinel, un adolescente incomprendido, se enfrenta a los problemas familiares y escolares mientras intenta escapar de una vida que siente que no le pertenece.",
        "screenings": []
    },
    {
        "id": "los-goonies",
        "title": "Los Goonies",
        "originalTitle": "The Goonies",
        "poster": "images/los-goonies.jpg",
        "director": "Richard Donner",
        "cast": [
            "Sean Astin",
            "Josh Brolin",
            "Jeff Cohen",
            "Corey Feldman",
            "Kerri Green",
            "Martha Plimpton",
            "Ke Huy Quan"
        ],
        "year": 1985,
        "duration": 113,
        "country": "Estados Unidos",
        "genres": [
            "Aventura",
            "Comedia",
            "Familia"
        ],
        "synopsis": "Mikey es un niño de trece años que, junto con su hermano mayor y sus amigos, forma la pandilla de los Goonies. Un buen día suben al desván de su casa y descubren por casualidad el mapa de un tesoro pirata del siglo XVII. Los Goonies deciden salir a buscarlo, adentrándose en una emocionante y peligrosa aventura. Duración total de la sesión 140'.",
        "screenings": []
    },
//60
    {
        "id": "los-otros",
        "title": "Los otros",
        "originalTitle": "The Others",
        "poster": "images/los-otros.jpg",
        "director": "Alejandro Amenábar",
        "cast": [
            "Nicole Kidman",
            "Fionnula Flanagan",
            "Christopher Eccleston",
            "Elaine Cassidy",
            "Alakina Mann"
        ],
        "year": 2001,
        "duration": 104,
        "country": "España, Estados Unidos, Francia",
        "genres": [
            "Terror",
            "Misterio",
            "Drama"
        ],
        "synopsis": "Tras la Segunda Guerra Mundial, Grace vive con sus dos hijos en una enorme casa aislada. Cuando empiezan a suceder extraños fenómenos, la familia descubre que quizá no está sola.",
        "screenings": []
    },
    {
        "id": "los-puentes-de-madison",
        "title": "Los puentes de Madison",
        "originalTitle": "The Bridges of Madison County",
        "poster": "images/los-puentes-de-madison.jpg",
        "director": "Clint Eastwood",
        "cast": [
            "Clint Eastwood",
            "Meryl Streep",
            "Annie Corley",
            "Victor Slezak"
        ],
        "year": 1995,
        "duration": 135,
        "country": "Estados Unidos",
        "genres": [
            "Drama",
            "Romance"
        ],
        "synopsis": "Un fotógrafo de National Geographic llega al condado de Madison para fotografiar sus famosos puentes y conoce a Francesca, una ama de casa con la que vivirá un intenso romance durante cuatro días.",
        "screenings": []
    },
    {
        "id": "los-siete-samurais",
        "title": "Los siete samuráis",
        "originalTitle": "Shichinin no samurai",
        "poster": "images/los-siete-samurais.jpg",
        "director": "Akira Kurosawa",
        "cast": [
            "Toshirō Mifune",
            "Takashi Shimura",
            "Keiko Tsushima",
            "Daisuke Katō",
            "Seiji Miyaguchi",
            "Isao Kimura",
            "Yoshio Inaba"
        ],
        "year": 1954,
        "duration": 207,
        "country": "Japón",
        "genres": [
            "Acción",
            "Drama",
            "Aventura"
        ],
        "synopsis": "Un pueblo campesino, amenazado por una banda de bandidos, contrata a siete samuráis para defenderlo. Entre ellos deberán preparar a los habitantes para resistir el inevitable ataque.",
        "screenings": []
    },
    {
        "id": "memories",
        "title": "Memories",
        "originalTitle": "Memorīzu",
        "poster": "images/memories.jpg",
        "director": "Kōji Morimoto, Tensai Okamura, Katsuhiro Ōtomo",
        "cast": [],
        "year": 1995,
        "duration": 113,
        "country": "Japón",
        "genres": [
            "Animación",
            "Ciencia ficción"
        ],
        "synopsis": "Antología de ciencia ficción formada por tres historias independientes que exploran recuerdos, tecnología, guerra y los aspectos más inquietantes de la imaginación humana.",
        "screenings": []
    },
    {
        "id": "michael",
        "title": "Michael",
        "originalTitle": "Michael",
        "poster": "images/michael.jpg",
        "director": "Antoine Fuqua",
        "cast": [
            "Jaafar Jackson",
            "Colman Domingo",
            "Nia Long",
            "Juliano Krue Valdi",
            "Miles Teller",
            "Kendrick Sampson"
        ],
        "year": 2026,
        "duration": 127,
        "country": "Estados Unidos, Reino Unido",
        "genres": [
            "Drama",
            "Biográfico",
            "Musical"
        ],
        "synopsis": "Retrato cinematográfico de Michael Jackson que recorre su trayectoria desde sus primeros años como integrante de los Jackson Five hasta convertirse en uno de los mayores iconos de la música y el entretenimiento.",
        "screenings": []
    },
    {
        "id": "moulin-rouge",
        "title": "Moulin Rouge",
        "originalTitle": "Moulin Rouge!",
        "poster": "images/moulin-rouge.jpg",
        "director": "Baz Luhrmann",
        "cast": [
            "Nicole Kidman",
            "Ewan McGregor",
            "John Leguizamo",
            "Jim Broadbent",
            "Richard Roxburgh"
        ],
        "year": 2001,
        "duration": 128,
        "country": "Australia, Estados Unidos",
        "genres": [
            "Musical",
            "Drama",
            "Romance"
        ],
        "synopsis": "En el París de 1900, el joven poeta Christian se enamora de Satine, la estrella del Moulin Rouge, mientras el club se enfrenta a la amenaza de un poderoso duque.",
        "screenings": []
    },
    {
        "id": "mulholland-drive",
        "title": "Mulholland Drive",
        "originalTitle": "Mulholland Drive",
        "poster": "images/mulholland-drive.jpg",
        "director": "David Lynch",
        "cast": [
            "Naomi Watts",
            "Laura Harring",
            "Justin Theroux",
            "Ann Miller",
            "Dan Hedaya"
        ],
        "year": 2001,
        "duration": 145,
        "country": "Estados Unidos, Francia",
        "genres": [
            "Drama",
            "Thriller",
            "Misterio"
        ],
        "synopsis": "Una aspirante a actriz llega a Los Ángeles y conoce a una mujer que ha perdido la memoria tras un accidente. Juntas intentan descubrir su identidad mientras se adentran en una misteriosa red de secretos.",
        "screenings": [
            {
                "cinema": "Cines Embajadores",
                "date": "2026-12-17",
                "time": "22:15"
            }
        ]
    },
    {
        "id": "mágico-el-enviado-de-los-dioses",
        "title": "Mágico, el enviado de los dioses",
        "originalTitle": "Mágico, el enviado de los dioses",
        "poster": "images/mágico-el-enviado-de-los-dioses.jpg",
        "director": "Ángel Rodríguez Vázquez",
        "cast": [
            "Roberto Cañedo",
            "Ana Luisa Peluffo",
            "Julia Patricia",
            "Norma Lee",
            "Gabriela Ríos"
        ],
        "year": 1990,
        "duration": 115,
        "country": "México",
        "genres": [
            "Fantástico",
            "Aventuras",
            "Acción",
            "Superhéroes",
            "Serie B"
        ],
        "synopsis": "Las fuerzas del mal amenazan Monterrey y sólo Mágico, un superhéroe llegado del espacio, puede enfrentarse a los supervillanos y salvar la ciudad.",
        "screenings": []
    },
    {
        "id": "origen",
        "title": "Origen",
        "originalTitle": "Inception",
        "poster": "images/origen.jpg",
        "director": "Christopher Nolan",
        "cast": [
            "Leonardo DiCaprio",
            "Joseph Gordon-Levitt",
            "Elliot Page",
            "Tom Hardy",
            "Ken Watanabe",
            "Marion Cotillard"
        ],
        "year": 2010,
        "duration": 150,
        "country": "Reino Unido, Estados Unidos",
        "genres": [
            "Ciencia ficción",
            "Thriller",
            "Acción"
        ],
        "synopsis": "Dom Cobb es un experto en infiltrarse en los sueños de otras personas para robar secretos. Su última misión consiste en hacer lo contrario: implantar una idea en la mente de un objetivo.",
        "screenings": []
    },
    {
        "id": "pesadilla-en-elm-street",
        "title": "Pesadilla en Elm Street",
        "originalTitle": "A Nightmare on Elm Street",
        "poster": "images/pesadilla-en-elm-street.jpg",
        "director": "Wes Craven",
        "cast": [
            "Heather Langenkamp",
            "John Saxon",
            "Robert Englund",
            "Ronee Blakley",
            "Johnny Depp"
        ],
        "year": 1984,
        "duration": 91,
        "country": "Estados Unidos",
        "genres": [
            "Terror",
            "Slasher"
        ],
        "synopsis": "Un grupo de adolescentes comienza a ser perseguido en sus sueños por Freddy Krueger, un asesino sobrenatural capaz de convertir sus pesadillas en una amenaza mortal.",
        "screenings": []
    },
//70
    {
        "id": "ponyo-en-el-acantilado",
        "title": "Ponyo en el acantilado",
        "originalTitle": "Gake no Ue no Ponyo",
        "poster": "images/ponyo-en-el-acantilado.jpg",
        "director": "Hayao Miyazaki",
        "cast": [
            "Tomoko Yamaguchi",
            "Kazushige Nagashima",
            "Nara Yuria",
            "Hiroki Doi",
            "Rumi Hiiragi"
        ],
        "year": 2008,
        "duration": 101,
        "country": "Japón",
        "genres": [
            "Animación",
            "Fantasía",
            "Aventura"
        ],
        "synopsis": "Ponyo, una pequeña criatura marina que sueña con convertirse en humana, conoce al niño Sosuke y desarrolla un fuerte vínculo con él, desencadenando una serie de acontecimientos mágicos junto al mar.",
        "screenings": []
    },
    {
        "id": "rambo-acorralado",
        "title": "Rambo, acorralado",
        "originalTitle": "First Blood",
        "poster": "images/rambo-acorralado.jpg",
        "director": "Ted Kotcheff",
        "cast": [
            "Sylvester Stallone",
            "Richard Crenna",
            "Brian Dennehy",
            "David Caruso"
        ],
        "year": 1982,
        "duration": 97,
        "country": "Estados Unidos",
        "genres": [
            "Acción",
            "Drama",
            "Thriller"
        ],
        "synopsis": "John Rambo, veterano de Vietnam, llega a un pequeño pueblo donde un enfrentamiento con el sheriff desencadena una persecución por las montañas en la que tendrá que luchar por sobrevivir.",
        "screenings": []
    },
    {
        "id": "réquiem-por-un-sueño",
        "title": "Réquiem por un sueño",
        "originalTitle": "Requiem for a Dream",
        "poster": "images/réquiem-por-un-sueño.jpg",
        "director": "Darren Aronofsky",
        "cast": [
            "Ellen Burstyn",
            "Jared Leto",
            "Jennifer Connelly",
            "Marlon Wayans"
        ],
        "year": 2000,
        "duration": 102,
        "country": "Estados Unidos",
        "genres": [
            "Drama",
            "Drama psicológico"
        ],
        "synopsis": "Cuatro personas persiguen sus propios sueños y esperanzas, pero sus adicciones y obsesiones les llevan progresivamente hacia una espiral de aislamiento y destrucción.",
        "screenings": []
    },
    {
        "id": "romeo-y-julieta",
        "title": "Romeo y Julieta",
        "originalTitle": "Romeo + Juliet",
        "poster": "images/romeo-y-julieta.jpg",
        "director": "Baz Luhrmann",
        "cast": [
            "Leonardo DiCaprio",
            "Claire Danes",
            "John Leguizamo",
            "Harold Perrineau",
            "Pete Postlethwaite",
            "Paul Sorvino"
        ],
        "year": 1996,
        "duration": 120,
        "country": "Estados Unidos, México, Australia, Canadá",
        "genres": [
            "Drama",
            "Romance",
            "Crimen"
        ],
        "synopsis": "La tragedia de Shakespeare se traslada a la moderna Verona Beach, donde Romeo y Julieta se enamoran pese a pertenecer a dos familias enfrentadas.",
        "screenings": []
    },
    {
        "id": "searching-for-sugar-man",
        "title": "Searching for Sugar Man",
        "originalTitle": "Searching for Sugar Man",
        "poster": "images/searching-for-sugar-man.jpg",
        "director": "Malik Bendjelloul",
        "cast": [
            "Sixto Rodríguez"
        ],
        "year": 2012,
        "duration": 87,
        "country": "Suecia",
        "genres": [
            "Documental",
            "Documental sobre música",
            "Biográfico"
        ],
        "synopsis": "A finales de los años 60, Sixto Rodríguez, un misterioso músico de Detroit, fue descubierto por dos productores que quedaron fascinados por sus canciones. Tras grabar dos discos sin alcanzar el éxito esperado, desapareció entre rumores sobre su muerte. Mientras tanto, su música se convirtió en un símbolo de libertad en la Sudáfrica del Apartheid. Décadas después, dos fans sudafricanos investigan qué ocurrió realmente con él y descubren una historia extraordinaria.",
        "screenings": []
    },
    {
        "id": "senderos-de-gloria",
        "title": "Senderos de gloria",
        "originalTitle": "Paths of Glory",
        "poster": "images/senderos-de-gloria.jpg",
        "director": "Stanley Kubrick",
        "cast": [
            "Kirk Douglas",
            "Ralph Meeker",
            "Adolphe Menjou",
            "George Macready"
        ],
        "year": 1957,
        "duration": 88,
        "country": "Estados Unidos",
        "genres": [
            "Drama",
            "Bélico"
        ],
        "synopsis": "Durante la Primera Guerra Mundial, tres soldados franceses son acusados injustamente de cobardía después de que un ataque contra las posiciones alemanas fracasa. Su superior intenta defenderlos frente a un consejo de guerra que busca convertirlos en chivos expiatorios.",
        "screenings": []
    },
    {
        "id": "ser-o-no-ser",
        "title": "Ser o no ser",
        "originalTitle": "To Be or Not to Be",
        "poster": "images/ser-o-no-ser.jpg",
        "director": "Ernst Lubitsch",
        "cast": [
            "Carole Lombard",
            "Jack Benny",
            "Robert Stack",
            "Felix Bressart"
        ],
        "year": 1942,
        "duration": 99,
        "country": "Estados Unidos",
        "genres": [
            "Comedia",
            "Guerra"
        ],
        "synopsis": "Una compañía teatral de Varsovia utiliza sus dotes para la interpretación y el disfraz para enfrentarse a los nazis durante la ocupación alemana de Polonia.",
        "screenings": []
    },
    {
        "id": "suspiria",
        "title": "Suspiria",
        "originalTitle": "Suspiria",
        "poster": "images/suspiria.jpg",
        "director": "Dario Argento",
        "cast": [
            "Jessica Harper",
            "Stefania Casini",
            "Flavio Bucci",
            "Joan Bennett",
            "Alida Valli"
        ],
        "year": 1977,
        "duration": 98,
        "country": "Italia",
        "genres": [
            "Terror",
            "Misterio"
        ],
        "synopsis": "Una joven bailarina estadounidense llega a una prestigiosa academia de danza alemana y pronto descubre que tras sus elegantes paredes se esconde una presencia sobrenatural y aterradora.",
        "screenings": []
    },
    {
        "id": "taxi-driver",
        "title": "Taxi Driver",
        "originalTitle": "Taxi Driver",
        "poster": "images/taxi-driver.jpg",
        "director": "Martin Scorsese",
        "cast": [
            "Robert De Niro",
            "Jodie Foster",
            "Cybill Shepherd",
            "Harvey Keitel",
            "Peter Boyle"
        ],
        "year": 1976,
        "duration": 114,
        "country": "Estados Unidos",
        "genres": [
            "Drama",
            "Crimen",
            "Thriller"
        ],
        "synopsis": "Travis Bickle, un veterano de Vietnam que trabaja como taxista nocturno en Nueva York, se hunde progresivamente en la soledad y la violencia mientras desarrolla una obsesión por limpiar las calles de aquello que considera corrupción.",
        "screenings": []
    },
//80
    {
        "id": "the-florida-project",
        "title": "The Florida Project",
        "originalTitle": "The Florida Project",
        "poster": "images/the-florida-project.jpg",
        "director": "Sean Baker",
        "cast": [
            "Brooklynn Prince",
            "Willem Dafoe",
            "Bria Vinaite",
            "Valeria Cotto"
        ],
        "year": 2017,
        "duration": 111,
        "country": "Estados Unidos",
        "genres": [
            "Drama"
        ],
        "synopsis": "Una niña de seis años vive con su madre en un motel barato cercano a Disney World. Mientras juega y explora los alrededores con sus amigos, su madre lucha por salir adelante.",
        "screenings": []
    },
    {
        "id": "the-freshman",
        "title": "El estudiante novato",
        "originalTitle": "The Freshman",
        "poster": "images/the-freshman.jpg",
        "director": "Fred C. Newmeyer, Sam Taylor",
        "cast": [
            "Harold Lloyd",
            "Jobyna Ralston",
            "Babe Ruth",
            "Brooks Benedict"
        ],
        "year": 1925,
        "duration": 76,
        "country": "Estados Unidos",
        "genres": [
            "Comedia",
            "Cine mudo"
        ],
        "synopsis": "Un joven ingenuo llega a la universidad convencido de que puede convertirse rápidamente en el alumno más popular, pero sus intentos por encajar provocan una sucesión de situaciones cómicas.",
        "screenings": []
    },
    {
        "id": "the-omen",
        "title": "La profecía",
        "originalTitle": "The Omen",
        "poster": "images/the-omen.jpg",
        "director": "Richard Donner",
        "cast": [
            "Gregory Peck",
            "Lee Remick",
            "David Warner",
            "Billie Whitelaw",
            "Harvey Stephens"
        ],
        "year": 1976,
        "duration": 111,
        "country": "Reino Unido, Estados Unidos",
        "genres": [
            "Terror",
            "Misterio"
        ],
        "synopsis": "Un diplomático estadounidense adopta a un niño después de que su propio hijo muera al nacer. Con el paso del tiempo empieza a descubrir que el pequeño Damien puede ser mucho más siniestro de lo que imaginaba.",
        "screenings": []
    },
    {
        "id": "un-poeta",
        "title": "Un poeta",
        "originalTitle": "Un poeta",
        "poster": "images/un-poeta.jpg",
        "director": "Simón Mesa Soto",
        "cast": [
            "Ubeimar Ríos",
            "Rebeca Andrade",
            "Guillermo Pérez"
        ],
        "year": 2025,
        "duration": 120,
        "country": "Colombia, Alemania, Suecia",
        "genres": [
            "Drama",
            "Comedia"
        ],
        "synopsis": "Un poeta fracasado y desencantado encuentra una nueva oportunidad cuando conoce a una joven con talento para la poesía y decide convertirse en su mentor.",
        "screenings": []
    },
    {
        "id": "viridiana",
        "title": "Viridiana",
        "originalTitle": "Viridiana",
        "poster": "images/viridiana.jpg",
        "director": "Luis Buñuel",
        "cast": [
            "Silvia Pinal",
            "Francisco Rabal",
            "Fernando Rey",
            "Margarita Lozano"
        ],
        "year": 1961,
        "duration": 90,
        "country": "España, México",
        "genres": [
            "Drama"
        ],
        "synopsis": "Viridiana, una joven novicia a punto de tomar los hábitos, visita a su tío antes de ingresar definitivamente en el convento. La visita desencadena una serie de acontecimientos que cambiarán por completo su vida y sus convicciones.",
        "screenings": []
    },
    {
        "id": "vértigo",
        "title": "Vértigo",
        "originalTitle": "Vertigo",
        "poster": "images/vértigo.jpg",
        "director": "Alfred Hitchcock",
        "cast": [
            "James Stewart",
            "Kim Novak",
            "Barbara Bel Geddes",
            "Tom Helmore",
            "Henry Jones"
        ],
        "year": 1958,
        "duration": 128,
        "country": "Estados Unidos",
        "genres": [
            "Thriller psicológico",
            "Misterio",
            "Romance"
        ],
        "synopsis": "Scottie Ferguson, un antiguo detective de la policía de San Francisco que sufre vértigo, es contratado para seguir a la misteriosa esposa de un conocido. La investigación le llevará a obsesionarse con ella y a descubrir un complejo secreto.",
        "screenings": []
    },
    {
        "id": "west-side-story",
        "title": "West Side Story",
        "originalTitle": "West Side Story",
        "poster": "images/west-side-story.jpg",
        "director": "Steven Spielberg",
        "cast": [
            "Ansel Elgort",
            "Rachel Zegler",
            "Ariana DeBose",
            "David Alvarez",
            "Mike Faist",
            "Rita Moreno"
        ],
        "year": 2021,
        "duration": 156,
        "country": "Estados Unidos",
        "genres": [
            "Musical",
            "Romance",
            "Drama"
        ],
        "synopsis": "En el Nueva York de los años 50, Tony y María se enamoran a pesar de pertenecer a dos bandas rivales, los Jets y los Sharks. Su relación se desarrolla en medio de la creciente tensión entre ambos grupos.",
        "screenings": []
    },
    {
        "id": "a-quién-ama-gilbert-grape",
        "title": "¿A quién ama Gilbert Grape?",
        "originalTitle": "What's Eating Gilbert Grape",
        "poster": "images/a-quién-ama-gilbert-grape.jpg",
        "director": "Lasse Hallström",
        "cast": [
            "Johnny Depp",
            "Leonardo DiCaprio",
            "Juliette Lewis",
            "Mary Steenburgen",
            "Darlene Cates",
            "John C. Reilly"
        ],
        "year": 1993,
        "duration": 118,
        "country": "Estados Unidos",
        "genres": [
            "Drama",
            "Comedia"
        ],
        "synopsis": "Gilbert Grape vive en el pequeño pueblo de Endora y dedica gran parte de su vida a cuidar de su familia, especialmente de su hermano menor Arnie y de su madre. La llegada de Becky hará que Gilbert empiece a plantearse su propia vida y el futuro que quiere.",
        "screenings": []
    },
    {
        "id": "érase-una-vez-en-américa",
        "title": "Érase una vez en América",
        "originalTitle": "Once Upon a Time in America",
        "poster": "images/érase-una-vez-en-américa.jpg",
        "director": "Sergio Leone",
        "cast": [
            "Robert De Niro",
            "James Woods",
            "Elizabeth McGovern",
            "Joe Pesci",
            "Treat Williams",
            "Tuesday Weld"
        ],
        "year": 1984,
        "duration": 229,
        "country": "Italia, Estados Unidos",
        "genres": [
            "Crimen",
            "Drama",
            "Épico"
        ],
        "synopsis": "Un antiguo gánster de Nueva York regresa a la ciudad después de décadas de ausencia y se enfrenta a los recuerdos, amistades, traiciones y decisiones que marcaron su ascenso durante la época de la Ley Seca.",
        "screenings": []
    },
    {
        "id": "amarga-navidad",
        "title": "Amarga Navidad",
        "originalTitle": "Amarga Navidad",
        "poster": "images/amarga-navidad.jpg",
        "director": "Pedro Almodóvar",
        "cast": [
            "Bárbara Lennie",
            "Leonardo Sbaraglia",
            "Aitana Sánchez-Gijón",
            "Victoria Luengo",
            "Patrick Criado",
            "Milena Smit",
            "Quim Gutiérrez",
            "Carmen Machi",
            "Gloria Muñoz",
            "Rossy de Palma",
            "Amaia Romero"
        ],
        "year": 2026,
        "duration": 111,
        "country": "España",
        "genres": [
            "Drama"
        ],
        "synopsis": "Elsa es una directora de publicidad cuya madre muere durante un largo puente de diciembre. Se refugia en el trabajo para evitar enfrentarse al duelo, hasta que un ataque de pánico la obliga a detenerse y replantearse su vida.",
        "screenings": []
    },
//90
    {
        "id": "a-todo-gas",
        "title": "A todo gas",
        "originalTitle": "The Fast and the Furious",
        "poster": "images/a-todo-gas.jpg",
        "director": "Rob Cohen",
        "cast": [
            "Paul Walker",
            "Vin Diesel",
            "Michelle Rodriguez",
            "Jordana Brewster",
            "Rick Yune",
            "Chad Lindberg"
        ],
        "year": 2001,
        "duration": 109,
        "country": "Estados Unidos",
        "genres": [
            "Acción",
            "Crimen",
            "Thriller"
        ],
        "synopsis": "Brian O'Conner, un policía infiltrado, se introduce en el mundo de las carreras callejeras de Los Ángeles para investigar una serie de robos de camiones. Allí conoce a Dominic Toretto, el líder de una banda de corredores, y comienza a cuestionarse dónde está realmente su lealtad.",
        "screenings": []
    },
    {
        "id": "carretera-perdida",
        "title": "Carretera perdida",
        "originalTitle": "Lost Highway",
        "poster": "images/carretera-perdida.jpg",
        "director": "David Lynch",
        "cast": [
            "Bill Pullman",
            "Patricia Arquette",
            "Balthazar Getty",
            "Robert Blake",
            "Robert Loggia"
        ],
        "year": 1997,
        "duration": 134,
        "country": "Estados Unidos",
        "genres": [
            "Mystery",
            "Thriller",
            "Drama"
        ],
        "synopsis": "Fred Madison, un músico de jazz que vive con su esposa Renee, recibe unos misteriosos vídeos que muestran lo que ocurre dentro de su propia casa. Tras ser acusado del asesinato de su mujer, Fred desaparece inexplicablemente de su celda y en su lugar aparece un joven mecánico que lleva una vida completamente diferente.",
        "screenings": []
    }, 
    {
        "id": "la-virgen-de-agosto",
        "title": "La virgen de agosto",
        "originalTitle": "La virgen de agosto",
        "poster": "images/la-virgen-de-agosto.jpg",
        "director": "Jonás Trueba",
        "cast": [
            "Itsaso Arana",
            "Vito Sanz",
            "Joe Manjón",
            "Isabelle Stoffel",
            "Luis Heras"
        ],
        "year": 2019,
        "duration": 129,
        "country": "España",
        "genres": [
            "Drama"
        ],
        "synopsis": "Eva es una mujer de treinta y tres años que decide quedarse en Madrid durante el caluroso mes de agosto, mientras la mayoría de la gente se va de vacaciones. A lo largo de esos días de verbenas y reencuentros, irá descubriendo en la ciudad una oportunidad para reflexionar y empezar de nuevo.",
        "screenings": []
    },
    {
        "id": "moonrise-kingdom",
        "title": "Moonrise Kingdom",
        "originalTitle": "Moonrise Kingdom",
        "poster": "images/moonrise-kingdom.jpg",
        "director": "Wes Anderson",
        "cast": [
            "Jared Gilman",
            "Kara Hayward",
            "Bruce Willis",
            "Edward Norton",
            "Bill Murray",
            "Frances McDormand"
        ],
        "year": 2012,
        "duration": 94,
        "country": "Estados Unidos",
        "genres": [
            "Comedia",
            "Drama",
            "Romance"
        ],
        "synopsis": "Años 60. Familiares y amigos buscan a dos niños de doce años que se han enamorado y han decidido fugarse juntos de su pueblo natal en una isla de Nueva Inglaterra. Diversas autoridades intentan encontrarlos antes de que una tormenta azote la costa.",
        "screenings": []
    }, 
    {
        "id": "mi-vecino-totoro",
        "title": "Mi vecino Totoro",
        "originalTitle": "Tonari no Totoro",
        "poster": "images/mi-vecino-totoro.jpg",
        "director": "Hayao Miyazaki",
        "cast": [
            "Noriko Hidaka",
            "Chika Sakamoto",
            "Hitoshi Takagi",
            "Shigesato Itoi"
        ],
        "year": 1988,
        "duration": 86,
        "country": "Japón",
        "genres": [
            "Animación",
            "Fantástico",
            "Aventura"
        ],
        "synopsis": "En los años 50, una familia japonesa se traslada al campo. Las dos hijas, Satsuki y Mei, entablan amistad con Totoro, un espíritu del bosque, y viven fantásticas aventuras en un entorno natural lleno de magia.",
        "screenings": []
    },
    {
        "id": "pastoris",
        "title": "Pastoris",
        "originalTitle": "Pastoris",
        "poster": "images/pastoris.jpg",
        "director": "Pablo Moreno",
        "cast": [
            "Raúl Escudero",
            "Laura Contreras",
            "Carlos Paca",
            "Sergio Cardoso"
        ],
        "year": 2024,
        "duration": 95,
        "country": "España",
        "genres": [
            "Drama"
        ],
        "synopsis": "Domingo, que ha sido dado por muerto en la guerra, regresa a su casa. Todo ha cambiado, incluso los suyos. Ahora él es la pieza que no encaja en la sociedad. Surge la posibilidad de un trabajo: pastorear un rebaño de ovejas desde Salamanca a Extremadura. Domingo inicia el viaje a través de la vía pecuaria, afrontando los peligros del camino y los de su propio interior.",
        "screenings": []
    },
    {
        "id": "begin-again",
        "title": "Begin Again",
        "originalTitle": "Begin Again",
        "poster": "images/begin-again.jpg",
        "director": "John Carney",
        "cast": [
            "Keira Knightley",
            "Mark Ruffalo",
            "Adam Levine",
            "Hailee Steinfeld",
            "James Corden"
        ],
        "year": 2013,
        "duration": 104,
        "country": "Estados Unidos",
        "genres": [
            "Comedia",
            "Drama",
            "Musica",
            "Romance"
        ],
        "synopsis": "Gretta y su novio de toda la vida Dave viajan a Nueva York cuando él consigue un contrato con una gran discográfica. Pero las tentaciones de la fama pronto alejan a Dave. Desconsolada, Gretta conoce a Dan, un productor discográfico en horas bajas que queda cautivado por su talento mientras la escucha actuar en un bar de East Village.",
        "screenings": []
    }, 
    {
        "id": "fresas-salvajes",
        "title": "Fresas salvajes",
        "originalTitle": "Smultronstället",
        "poster": "images/fresas-salvajes.jpg",
        "director": "Ingmar Bergman",
        "cast": [
            "Victor Sjöström",
            "Bibi Andersson",
            "Ingrid Thulin",
            "Gunnar Björnstrand"
        ],
        "year": 1957,
        "duration": 91,
        "country": "Suecia",
        "genres": [
            "Drama"
        ],
        "synopsis": "Un anciano profesor de medicina, Isak Borg, viaja en coche desde Estocolmo hasta Lund con su nuera para recibir un homenaje académico. A lo largo del trayecto, los encuentros con diversos personajes y los vívidos recuerdos y sueños de su juventud le llevan a reflexionar sobre su vida, su egoísmo y sus relaciones personales.",
        "screenings": []
    },
    {
        "id": "harry-potter-y-la-piedra-filosofal",
        "title": "Harry Potter y la piedra filosofal",
        "originalTitle": "Harry Potter and the Sorcerer's Stone",
        "poster": "images/harry-potter-y-la-piedra-filosofal.jpg",
        "director": "Chris Columbus",
        "cast": [
            "Daniel Radcliffe",
            "Rupert Grint",
            "Emma Watson",
            "Robbie Coltrane",
            "Richard Harris",
            "Alan Rickman",
            "Maggie Smith"
        ],
        "year": 2001,
        "duration": 152,
        "country": "Reino Unido, Estados Unidos",
        "genres": [
            "Fantástico",
            "Aventura",
            "Familiar"
        ],
        "synopsis": "El día de su undécimo cumpleaños, Harry Potter descubre que es hijo de dos conocidos hechiceros y que posee poderes mágicos. Tras ser invitado a estudiar en el Colegio Hogwarts de Magia y Hechicería, inicia una aventura en la que descubrirá la verdad sobre el pasado de sus padres y la amenaza del malvado Lord Voldemort.",
        "screenings": []
    },
    {
        "id": "en-el-nombre-del-padre",
        "title": "En el nombre del padre",
        "originalTitle": "In the Name of the Father",
        "poster": "images/en-el-nombre-del-padre.jpg",
        "director": "Jim Sheridan",
        "cast": [
            "Daniel Day-Lewis",
            "Pete Postlethwaite",
            "Emma Thompson",
            "John Lynch"
        ],
        "year": 1993,
        "duration": 133,
        "country": "Irlanda, Reino Unido",
        "genres": [
            "Drama",
            "Biográfico",
            "Drama judicial"
        ],
        "synopsis": "Belfast, años 70. Gerry es injustamente acusado de participar en un atentado del IRA en Guildford y condenado a cadena perpetua junto a su padre Giuseppe. En prisión, Gerry descubre la fuerza interior de su padre mientras una abogada entregada a la causa lucha por demostrar su inocencia y destapar uno de los mayores errores judiciales de la historia de Reino Unido.",
        "screenings": []
    },
//100
    {
        "id": "mudras-bailando-los-hilos-invisibles",
        "title": "Mudras. Bailando los hilos invisibles",
        "originalTitle": "Mudras. Bailando los hilos invisibles",
        "poster": "images/mudras-bailando-los-hilos-invisibles.jpg",
        "director": "María Salgado",
        "cast": [
            "Mónica de la Fuente",
            "Nazaré de la Fuente"
        ],
        "year": 2025,
        "duration": 78,
        "country": "España, India",
        "genres": [
            "Documental",
            "Baile"
        ],
        "synopsis": "Documental que explora los hilos invisibles que conectan culturas y generaciones a través de la danza, tendiendo un puente entre la danza española y las danzas clásicas del sur de la India. La historia sigue a Mónica de la Fuente y su hija Nazaré, ambas bailarinas, en un viaje artístico y vital que une pasado y presente. Hace tres décadas, Mónica descubrió las artes escénicas del sur de la India; ahora es Nazaré quien emprende ese mismo camino para nutrirse de esa tradición y crear junto a su madre una nueva obra coreográfica.",
        "screenings": []
    },
    {
        "id": "bohemian-rhapsody",
        "title": "Bohemian Rhapsody",
        "originalTitle": "Bohemian Rhapsody",
        "poster": "images/bohemian-rhapsody.jpg",
        "director": "Bryan Singer",
        "cast": [
            "Rami Malek",
            "Lucy Boynton",
            "Gwilym Lee",
            "Ben Hardy",
            "Joseph Mazzello",
            "Aidan Gillen"
        ],
        "year": 2018,
        "duration": 134,
        "country": "Reino Unido, Estados Unidos",
        "genres": [
            "Drama",
            "Biográfico",
            "Musical"
        ],
        "synopsis": "Retrato de la banda Queen y de su carismático cantante Freddie Mercury, desde sus inicios en los años 70 hasta su mítica actuación en el concierto Live Aid de 1985 en el estadio de Wembley.",
        "screenings": []
    },
    {
        "id": "mamma-mia",
        "title": "Mamma Mia!",
        "originalTitle": "Mamma Mia!",
        "poster": "images/mamma-mia.jpg",
        "director": "Phyllida Lloyd",
        "cast": [
            "Meryl Streep",
            "Pierce Brosnan",
            "Colin Firth",
            "Stellan Skarsgård",
            "Julie Walters",
            "Amanda Seyfried",
            "Christine Baranski"
        ],
        "year": 2008,
        "duration": 108,
        "country": "Reino Unido, Estados Unidos",
        "genres": [
            "Musical",
            "Comedia",
            "Romance"
        ],
        "synopsis": "Sophie, una joven a punto de casarse en una idílica isla griega, invita a la boda a tres hombres del pasado de su madre con la esperanza de averiguar quién de ellos es su verdadero padre, todo a ritmo de los grandes éxitos de ABBA.",
        "screenings": []
    },
    {
        "id": "el-gran-showman",
        "title": "El gran showman",
        "originalTitle": "The Greatest Showman",
        "poster": "images/el-gran-showman.jpg",
        "director": "Michael Gracey",
        "cast": [
            "Hugh Jackman",
            "Zendaya",
            "Zac Efron",
            "Michelle Williams",
            "Rebecca Ferguson"
        ],
        "year": 2017,
        "duration": 105,
        "country": "Estados Unidos",
        "genres": [
            "Musical",
            "Drama",
            "Biográfico"
        ],
        "synopsis": "Un musical fascinante e inspirador que celebra el nacimiento del negocio del espectáculo y la historia del visionario P.T. Barnum, quien partió de la nada para crear un espectáculo que se convirtió en una sensación mundial.",
        "screenings": []
    },
    {
        "id": "love-actually",
        "title": "Love Actually",
        "originalTitle": "Love Actually",
        "poster": "images/love-actually.jpg",
        "director": "Richard Curtis",
        "cast": [
            "Hugh Grant",
            "Liam Neeson",
            "Colin Firth",
            "Laura Linney",
            "Emma Thompson",
            "Alan Rickman",
            "Keira Knightley",
            "Bill Nighy"
        ],
        "year": 2003,
        "duration": 135,
        "country": "Reino Unido, Estados Unidos",
        "genres": [
            "Comedia",
            "Romance",
            "Drama"
        ],
        "synopsis": "En Londres, poco antes de las navidades, se entrelazan varias historias de amor y desamor. Desde el nuevo primer ministro hasta una vieja estrella del rock, pasando por un escritor despechado o una novia en apuros, todos se enfrentan a los altibajos del corazón en la época más mágica del año.",
        "screenings": [
            {
                "cinema": "Kinépolis Ciudad de la Imagen",
                "date": "2026-12-17",
                "time": "19:00"
            },
            {
                "cinema": "Cines Embajadores",
                "date": "2026-12-17",
                "time": "19:30",
                "version": "Presentación con Juan Sanguino - Embajadores Río"
            }
        ]
    },
    {
        "id": "parada-en-el-infierno",
        "title": "Parada en el infierno",
        "originalTitle": "Stop Over in Hell",
        "poster": "images/parada-en-el-infierno.jpg",
        "director": "Víctor Matellano",
        "cast": [
            "Tania Watson",
            "Pablo Scola",
            "Veki Velilla",
            "Denis Rafter",
            "Nadia de Santiago",
            "Manuel Bandera"
        ],
        "year": 2016,
        "duration": 91,
        "country": "España",
        "genres": [
            "Western",
            "Thriller",
            "Acción"
        ],
        "synopsis": "Ernest y Chris regentan una parada de inteligencias en un recóndito lugar del Oeste americano. Su tranquilidad se rompe de forma salvaje cuando irrumpe un despiadado grupo de facinerosos liderado por el Coronel a la espera de un cargamento de oro, convirtiendo el lugar en un sangriento juego de supervivencia.",
        "screenings": [
        ]
    },
    {
        "id": "gaua",
        "title": "Gaua",
        "originalTitle": "Gaua",
        "poster": "images/gaua.jpg",
        "director": "Paul Urkijo Alijo",
        "cast": [
            "Yune Nogueiras",
            "Elena Uriz"
        ],
        "year": 2024,
        "duration": 60,
        "country": "España",
        "genres": [
            "Terror",
            "Fantástico"
        ],
        "synopsis": "En una noche en la Europa del siglo XVII, una joven que camina por el bosque para huir de unos cazadores de brujas se topa con unas misteriosas ancianas que están lavando ropa al borde del río.",
        "screenings": []
    },
    {
        "id": "asalto-a-la-comisaria-del-distrito-13",
        "title": "Asalto a la comisaría del distrito 13",
        "originalTitle": "Assault on Precinct 13",
        "poster": "images/asalto-a-la-comisaria-del-distrito-13.jpg",
        "director": "John Carpenter",
        "cast": [
            "Austin Stoker",
            "Darwin Joston",
            "Laurie Zim",
            "Martin West"
        ],
        "year": 1976,
        "duration": 91,
        "country": "Estados Unidos",
        "genres": [
            "Acción",
            "Thriller",
            "Crimen"
        ],
        "synopsis": "Un policía en su primera noche de servicio debe unir fuerzas con los prisioneros de una comisaría a punto de cerrar para defenderse del asedio inminente de una sangrienta banda callejera.",
        "screenings": []
    },
    {
        "id": "depredador-2",
        "title": "Depredador 2",
        "originalTitle": "Predator 2",
        "poster": "images/depredador-2.jpg",
        "director": "Stephen Hopkins",
        "cast": [
            "Danny Glover",
            "Gary Busey",
            "Rubén Blades",
            "Maria Conchita Alonso",
            "Bill Paxton"
        ],
        "year": 1990,
        "duration": 108,
        "country": "Estados Unidos",
        "genres": [
            "Acción",
            "Ciencia ficción",
            "Terror"
        ],
        "synopsis": "Un extraterrestre cazador llega a una calurosa ciudad de Los Ángeles sumida en una brutal guerra entre bandas de narcotraficantes. Un veterano policía intentará atrapar a la criatura antes de convertirse en su próxima presa.",
        "screenings": []
    },
    {
        "id": "horizonte-final",
        "title": "Horizonte Final",
        "originalTitle": "Event Horizon",
        "poster": "images/horizonte-final.jpg",
        "director": "Paul W.S. Anderson",
        "cast": [
            "Laurence Fishburne",
            "Sam Neill",
            "Kathleen Quinlan",
            "Joely Richardson",
            "Jason Isaacs"
        ],
        "year": 1997,
        "duration": 96,
        "country": "Reino Unido, Estados Unidos",
        "genres": [
            "Ciencia ficción",
            "Terror"
        ],
        "synopsis": "En el año 2047, una nave de rescate es enviada a investigar la reaparición de la 'Event Horizon', una nave experimental desaparecida siete años atrás en los confines del sistema solar. Al abordar la nave, la tripulación descubrirá que algo aterrador ha regresado con ella.",
        "screenings": [
            {
                "cinema": "mk2 Cine Paz",
                "date": "2026-12-19",
                "time": "22:00"
            }
        ]
    },
//110
    {
        "id": "la-iguana",
        "title": "La iguana",
        "originalTitle": "Iguana",
        "poster": "images/la-iguana.jpg",
        "director": "Monte Hellman",
        "cast": [
            "Everett McGill",
            "Michael Madsen",
            "Fabio Testi",
            "Maru Valdivielso"
        ],
        "year": 1988,
        "duration": 88,
        "country": "Estados Unidos, Italia, España",
        "genres": [
            "Drama",
            "Aventura"
        ],
        "synopsis": "Un marinero deforme y maltratado por la tripulación de su barco decide rebelarse y escapar a una isla desierta de las Galápagos, donde se proclama rey y declara la guerra al resto de la humanidad.",
        "screenings": []
    },
    {
        "id": "quiz-show-el-dilema",
        "title": "Quiz Show (El dilema)",
        "originalTitle": "Quiz Show",
        "poster": "images/quiz-show-el-dilema.jpg",
        "director": "Robert Redford",
        "cast": [
            "John Turturro",
            "Ralph Fiennes",
            "Rob Morrow",
            "Paul Scofield",
            "Mira Sorvino"
        ],
        "year": 1994,
        "duration": 133,
        "country": "Estados Unidos",
        "genres": [
            "Drama",
            "Historia"
        ],
        "synopsis": "A finales de los años 50, el concurso de televisión 'Twenty-One' arrasa en audiencia. Cuando un modesto concursante es obligado a perder para dejar paso a un atractivo profesor universitario, se desata un escándalo de corrupción y manipulación mediática.",
        "screenings": []
    },
    {
        "id": "un-lugar-llamado-milagro",
        "title": "Un lugar llamado Milagro",
        "originalTitle": "The Milagro Beanfield War",
        "poster": "images/un-lugar-llamado-milagro.jpg",
        "director": "Robert Redford",
        "cast": [
            "Rubén Blades",
            "Sônia Braga",
            "Christopher Walken",
            "John Heard",
            "Melanie Griffith"
        ],
        "year": 1988,
        "duration": 117,
        "country": "Estados Unidos",
        "genres": [
            "Comedia",
            "Drama",
            "Fantástico"
        ],
        "synopsis": "En un pequeño pueblo de Nuevo México, un agricultor decide regar ilegalmente su parcela de judías usando agua de un proyecto urbanístico, desencadenando un conflicto entre la comunidad local y los grandes especuladores.",
        "screenings": []
    },
    {
        "id": "el-dependiente",
        "title": "El dependiente",
        "originalTitle": "El dependiente",
        "poster": "images/el-dependiente.jpg",
        "director": "Leonardo Favio",
        "cast": [
            "Walter Vidarte",
            "Graciela Borges",
            "Fernando Iglesias",
            "Nora Cullen"
        ],
        "year": 1969,
        "duration": 87,
        "country": "Argentina",
        "genres": [
            "Drama"
        ],
        "synopsis": "Fernández es el maduro dependiente de una ferretería cuyo dueño está muy enfermo. Espera con ansias la muerte del anciano para heredar el negocio, mientras entabla una extraña relación con una joven del pueblo.",
        "screenings": []
    },
    {
        "id": "route-irish",
        "title": "Route Irish",
        "originalTitle": "Route Irish",
        "poster": "images/route-irish.jpg",
        "director": "Ken Loach",
        "cast": [
            "Mark Womack",
            "Andrea Lowe",
            "John Bishop",
            "Geoff Bell"
        ],
        "year": 2010,
        "duration": 109,
        "country": "Reino Unido, Francia",
        "genres": [
            "Drama",
            "Thriller"
        ],
        "synopsis": "Tras la muerte de su mejor amigo en la peligrosa carretera que une el aeropuerto de Bagdad con la Zona Verde, un contratista de seguridad privada rechaza la versión oficial y emprende su propia investigación en Liverpool.",
        "screenings": []
    },
    {
        "id": "en-un-mundo-libre",
        "title": "En un mundo libre...",
        "originalTitle": "It's a Free World...",
        "poster": "images/en-un-mundo-libre.jpg",
        "director": "Ken Loach",
        "cast": [
            "Kierston Wareing",
            "Juliet Ellis",
            "Leslaw Zurek",
            "Colin Caughlin"
        ],
        "year": 2007,
        "duration": 96,
        "country": "Reino Unido, Italia, Alemania, España",
        "genres": [
            "Drama"
        ],
        "synopsis": "Tras ser despedida de una empresa de trabajo temporal, una ambiciosa mujer decide montar su propia agencia informal de contratación de inmigrantes ilegales, entrando en una espiral de explotación moralmente cuestionable.",
        "screenings": []
    },
    {
        "id": "kinetta",
        "title": "Kinetta",
        "originalTitle": "Kinetta",
        "poster": "images/kinetta.jpg",
        "director": "Yorgos Lanthimos",
        "cast": [
            "Evangelia Randou",
            "Aris Servetalis",
            "Costas Xikominos"
        ],
        "year": 2005,
        "duration": 95,
        "country": "Grecia",
        "genres": [
            "Drama"
        ],
        "synopsis": "En una desierta ciudad costera griega fuera de temporada, un policía obsesionado con los coches, una camarera de hotel y un fotógrafo se dedican a recrear minuciosamente violentos crímenes reales ocurridos en la zona.",
        "screenings": []
    },
    {
        "id": "la-conspiracion",
        "title": "La conspiración",
        "originalTitle": "The Conspirator",
        "poster": "images/la-conspiracion.jpg",
        "director": "Robert Redford",
        "cast": [
            "James McAvoy",
            "Robin Wright",
            "Kevin Kline",
            "Evan Rachel Wood",
            "Tom Wilkinson"
        ],
        "year": 2010,
        "duration": 122,
        "country": "Estados Unidos",
        "genres": [
            "Drama",
            "Historia"
        ],
        "synopsis": "Tras el asesinato de Abraham Lincoln, siete hombres y una mujer son arrestados. Un joven héroe de la Guerra Civil es encargado de defender a Mary Surratt, la única mujer acusada de formar parte del complot para acabar con el presidente.",
        "screenings": []
    },
    {
        "id": "la-ruta-de-salina",
        "title": "La ruta de Salina",
        "originalTitle": "La route de Salina",
        "poster": "images/la-ruta-de-salina.jpg",
        "director": "Georges Lautner",
        "cast": [
            "Mimsy Farmer",
            "Robert Walker Jr.",
            "Rita Hayworth",
            "Ed Begley"
        ],
        "year": 1970,
        "duration": 96,
        "country": "Francia, Italia",
        "genres": [
            "Drama",
            "Misterio"
        ],
        "synopsis": "Un joven hippy errante llega a una gasolinera aislada en el desierto donde la dueña y su atractiva hija confunden al forastero con su hijo y hermano desaparecido años atrás, sumergiéndolo en una turbia dinámica familiar.",
        "screenings": []
    },
    {
        "id": "sonar-sonar",
        "title": "Soñar, soñar",
        "originalTitle": "Soñar, soñar",
        "poster": "images/sonar-sonar.jpg",
        "director": "Leonardo Favio",
        "cast": [
            "Carlos Monzón",
            "Gian Franco Pagliaro",
            "Nora Cullen"
        ],
        "year": 1976,
        "duration": 85,
        "country": "Argentina",
        "genres": [
            "Comedia",
            "Drama"
        ],
        "synopsis": "Carlos, un joven mecánico ingenuo y soñador, conoce a El Rulo, un buscavidas que le promete una vida de aventuras y éxito artístico. Convencidos de que pueden triunfar como artistas, ambos viajan a Buenos Aires para perseguir la fama, pero pronto descubren que sus sueños chocan con una realidad mucho más dura de lo que esperaban.",
        "screenings": []
    },
//120
    {
        "id": "jimmys-hall",
        "title": "Jimmy's Hall",
        "originalTitle": "Jimmy's Hall",
        "poster": "images/jimmys-hall.jpg",
        "director": "Ken Loach",
        "cast": [
            "Barry Ward",
            "Simone Kirby",
            "Jim Norton",
            "Andrew Scott"
        ],
        "year": 2014,
        "duration": 109,
        "country": "Reino Unido, Irlanda, Francia",
        "genres": [
            "Drama",
            "Historia"
        ],
        "synopsis": "En 1932, tras diez años de exilio en Estados Unidos, el activista político Jimmy Gralton regresa a su Irlanda natal para reabrir un centro comunitario y de baile, chocando frontalmente con la Iglesia y las autoridades locales.",
        "screenings": []
    },
    {
        "id": "el-espiritu-del-45",
        "title": "El espíritu del 45",
        "originalTitle": "The Spirit of '45",
        "poster": "images/el-espiritu-del-45.jpg",
        "director": "Ken Loach",
        "cast": [
            "Documental"
        ],
        "year": 2013,
        "duration": 94,
        "country": "Reino Unido",
        "genres": [
            "Documental",
            "Historia"
        ],
        "synopsis": "Documental que examina el espíritu de unidad nacional que floreció en el Reino Unido tras la Segunda Guerra Mundial y que llevó a la creación del Estado del bienestar, la sanidad pública y la nacionalización de los servicios básicos.",
        "screenings": []
    },
    {
        "id": "la-isla-de-la-muerte",
        "title": "La isla de la muerte",
        "originalTitle": "Island of the Doomed",
        "poster": "images/la-isla-de-la-muerte.jpg",
        "director": "Mel Welles",
        "cast": [
            "Cameron Mitchell",
            "Elisa Montés",
            "George Martin",
            "Rolf von Nauckhoff"
        ],
        "year": 1967,
        "duration": 88,
        "country": "España, Alemania del Este",
        "genres": [
            "Terror",
            "Ciencia ficción"
        ],
        "synopsis": "Un grupo de científicos e invitados llega a una remota isla del Mediterráneo donde un misterioso botánico ha creado una especie silvestre de planta carnívora mutante alimentada con sangre humana.",
        "screenings": []
    },
    {
        "id": "pacto-de-silencio",
        "title": "Pacto de silencio",
        "originalTitle": "The Company You Keep",
        "poster": "images/pacto-de-silencio.jpg",
        "director": "Robert Redford",
        "cast": [
            "Robert Redford",
            "Shia LaBeouf",
            "Julie Christie",
            "Susan Sarandon",
            "Nick Nolte",
            "Stanley Tucci"
        ],
        "year": 2012,
        "duration": 121,
        "country": "Estados Unidos",
        "genres": [
            "Thriller",
            "Drama"
        ],
        "synopsis": "Jim Grant es un antiguo radical pacifista de los Weather Underground que lleva treinta años viviendo en secreto como abogado. Cuando un joven e inquisitivo periodista descubre su verdadera identidad, Grant se ve obligado a emprender la huida para limpiar su nombre.",
        "screenings": []
    },
    {
        "id": "la-parte-de-los-angeles",
        "title": "La parte de los ángeles",
        "originalTitle": "The Angels' Share",
        "poster": "images/la-parte-de-los-angeles.jpg",
        "director": "Ken Loach",
        "cast": [
            "Paul Brannigan",
            "John Henshaw",
            "Gary Maitland",
            "Jasmin Riggins",
            "William Ruane"
        ],
        "year": 2012,
        "duration": 101,
        "country": "Reino Unido, Francia",
        "genres": [
            "Comedia",
            "Drama"
        ],
        "synopsis": "Robbie es un joven escocés de Glasgow con un pasado delictivo a punto de ser padre. Evita la cárcel al ser condenado a trabajos comunitarios, donde conoce a un educador social que les introduce a él y a sus compañeros en el apasionante mundo del whisky de malta.",
        "screenings": []
    },
    {
    "id": "juan-moreira",
    "title": "Juan Moreira",
    "originalTitle": "Juan Moreira",
    "poster": "images/juan-moreira.jpg",
    "director": "Leonardo Favio",
    "cast": [
        "Rodolfo Bebán",
        "Jorge Villalba",
        "Pablo Cumo",
        "Elcira Olivera Garcés",
        "Edgardo Suárez"
    ],
    "year": 1973,
    "duration": 98,
    "country": "Argentina",
    "genres": [
        "Drama",
        "Historia",
        "Western"
    ],
    "synopsis": "A finales del siglo XIX, Juan Moreira es un gaucho bueno, trabajador y respetado que solo busca vivir en paz con su esposa y su hijo. Su destino cambia drásticamente cuando el teniente alcalde del pueblo se niega a pagarle una deuda y, ante sus quejas, lo castiga y humilla públicamente, obligándolo a convertirse en un fuera de la ley.",
    "screenings": []
    },
    {
        "id": "la-leyenda-de-bagger-vance",
        "title": "La leyenda de Bagger Vance",
        "originalTitle": "The Legend of Bagger Vance",
        "poster": "images/la-leyenda-de-bagger-vance.jpg",
        "director": "Robert Redford",
        "cast": [
            "Will Smith",
            "Matt Damon",
            "Charlize Theron",
            "Bruce McGill",
            "Jack Lemmon"
        ],
        "year": 2000,
        "duration": 126,
        "country": "Estados Unidos",
        "genres": [
            "Drama",
            "Deporte"
        ],
        "synopsis": "Tras regresar traumatizado de la Primera Guerra Mundial, un prometedor golfista ha perdido su swing y su pasión por la vida. Su oportunidad de redención llega con un torneo benéfico y la repentina aparición de un enigmático caddy llamado Bagger Vance.",
        "screenings": []
    },
    {
        "id": "la-cuadrilla",
        "title": "La cuadrilla",
        "originalTitle": "The Navigators",
        "poster": "images/la-cuadrilla.jpg",
        "director": "Ken Loach",
        "cast": [
            "Dean Andrews",
            "Thomas Craig",
            "Joe Duttine",
            "Steve Huison",
            "Venn Tracey"
        ],
        "year": 2001,
        "duration": 96,
        "country": "Reino Unido, Alemania, España",
        "genres": [
            "Drama",
            "Comedia"
        ],
        "synopsis": "A mediados de los años 90, la privatización del sistema ferroviario británico afecta directamente a una cuadrilla de trabajadores en Yorkshire. Entre la incertidumbre laboral y los despidos, el grupo lucha por mantener su dignidad y sentido del compañerismo.",
        "screenings": []
    },
    {
        "id": "el-rio-de-la-vida",
        "title": "El río de la vida",
        "originalTitle": "A River Runs Through It",
        "poster": "images/el-rio-de-la-vida.jpg",
        "director": "Robert Redford",
        "cast": [
            "Craig Sheffer",
            "Brad Pitt",
            "Tom Skerritt",
            "Brenda Blethyn",
            "Emily Lloyd"
        ],
        "year": 1992,
        "duration": 123,
        "country": "Estados Unidos",
        "genres": [
            "Drama"
        ],
        "synopsis": "En la Montana de principios del siglo XX, dos hermanos, hijos de un estricto pastor presbiteriano, crecen unidos por la pasión compartida por la pesca con mosca, aunque sus caminos vitales acaban tomando rumbos muy opuestos.",
        "screenings": []
    },
    {
        "id": "more",
        "title": "More",
        "originalTitle": "More",
        "poster": "images/more.jpg",
        "director": "Barbet Schroeder",
        "cast": [
            "Mimsy Farmer",
            "Klaus Grünberg",
            "Heinz Engelmann",
            "Michel Chanderli"
        ],
        "year": 1969,
        "duration": 116,
        "country": "Francia, Alemania, Luxemburgo",
        "genres": [
            "Drama",
            "Romance"
        ],
        "synopsis": "Un estudiante alemán viaja a París a finales de los 60, donde conoce a una enigmática joven estadounidense. Juntos viajan a la isla de Ibiza, sumergiéndose en el movimiento hippie y en una destructiva espiral de adicción a las drogas con banda sonora de Pink Floyd.",
        "screenings": []
    },
//130
    {
        "id": "nazareno-cruz-y-el-lobo",
        "title": "Nazareno Cruz y el lobo",
        "originalTitle": "Nazareno Cruz y el lobo",
        "poster": "images/nazareno-cruz-y-el-lobo.jpg",
        "director": "Leonardo Favio",
        "cast": [
            "Juan José Camero",
            "Marina Magali",
            "Alfredo Alcón",
            "Lautaro Murúa"
        ],
        "year": 1975,
        "duration": 101,
        "country": "Argentina",
        "genres": [
            "Fantástico",
            "Drama",
            "Terror"
        ],
        "synopsis": "Nazareno Cruz es un joven campesino sobre el que pesa una antigua superstición al ser el séptimo hijo varón. Aunque crece libre de la maldición y lleva una vida tranquila, todo cambia cuando se enamora de Griselda y la leyenda del Lobizón se activa irrevocablemente.",
        "screenings": []
    },
    {
        "id": "cuando-eramos-jovenes",
        "title": "We Were Young",
        "originalTitle": "A byahme mladi (We Were Young)",
        "poster": "images/cuando-eramos-jovenes.jpg",
        "director": "Binka Zhelyazkova",
        "cast": [
            "Dimitar Buynozov",
            "Rumyana Karabelova",
            "Lyudmila Cheshmedzhieva",
            "Georgi Georgiev-Getz"
        ],
        "year": 1961,
        "duration": 110,
        "country": "Bulgaria",
        "genres": [
            "Drama",
            "Guerra"
        ],
        "synopsis": "Durante la Segunda Guerra Mundial en Sofía, un grupo de jóvenes miembros de la resistencia antifascista vive sus primeros amores, ideales e ilusiones bajo la constante sombra del peligro y la traición.",
        "screenings": []
    },
    {
        "id": "the-bright-and-dark-sides-of-things",
        "title": "The Bright and Dark Sides of Things",
        "originalTitle": "Lice i opako",
        "poster": "images/the-bright-and-dark-sides-of-things.jpg",
        "director": "Binka Zhelyazkova",
        "cast": [
            "Documental"
        ],
        "year": 1982,
        "duration": 129,
        "country": "Bulgaria",
        "genres": [
            "Documental"
        ],
        "synopsis": "Impactante documental sobre la vida y el sufrimiento de las mujeres en la cárcel de Sliven (Bulgaria) que dan a luz a sus hijos tras los barrotes. A través de sus desgarradores testimonios, la cineasta plantea cuestiones fundamentales sobre la culpa, el arrepentimiento y la redención. Prohibida por el régimen, no se estrenó hasta 1990.",
        "screenings": []
    },
    {
        "id": "el-hombre-que-susurraba-a-los-caballos",
        "title": "El hombre que susurraba a los caballos",
        "originalTitle": "The Horse Whisperer",
        "poster": "images/el-hombre-que-susurraba-a-los-caballos.jpg",
        "director": "Robert Redford",
        "cast": [
            "Robert Redford",
            "Kristin Scott Thomas",
            "Scarlett Johansson",
            "Sam Neill",
            "Dianne Wiest"
        ],
        "year": 1998,
        "duration": 169,
        "country": "Estados Unidos",
        "genres": [
            "Drama",
            "Romance"
        ],
        "synopsis": "Tras sufrir un grave accidente a caballo junto a su mejor amiga, la joven Grace y su caballo quedan traumatizados. Su madre viaja hasta Montana en busca de Tom Booker, un conocido 'susurrador' con un don especial para curar a los caballos y a las personas.",
        "screenings": []
    },
    {
        "id": "life-flows-slowly-by",
        "title": "Life Flows Slowly By...",
        "originalTitle": "Zhivotat si teche tiho...",
        "poster": "images/life-flows-slowly-by.jpg",
        "director": "Binka Zhelyazkova, Hristo Ganev",
        "cast": [
            "Apostol Karamitev",
            "Lyubomir Kabakchiev",
            "Gani Staikov"
        ],
        "year": 1957,
        "duration": 112,
        "country": "Bulgaria",
        "genres": [
            "Drama"
        ],
        "synopsis": "Años después del fin de la contienda, un grupo de antiguos partisanos antifascistas se reencuentra en la Bulgaria socialista para descubrir con amargura cómo los ideales de su juventud han dado paso al distanciamiento, la burocracia y el desencanto.",
        "screenings": []
    },
    {
        "id": "yo-daniel-blake",
        "title": "Yo, Daniel Blake",
        "originalTitle": "I, Daniel Blake",
        "poster": "images/yo-daniel-blake.jpg",
        "director": "Ken Loach",
        "cast": [
            "Dave Johns",
            "Hayley Squires",
            "Sharon Percy",
            "Briana Shann"
        ],
        "year": 2016,
        "duration": 100,
        "country": "Reino Unido, Francia",
        "genres": [
            "Drama"
        ],
        "synopsis": "Daniel Blake, un carpintero inglés de 59 años, se ve obligado a acudir a las ayudas sociales tras sufrir un problema cardíaco. A pesar de los médicos, la burocracia estatal le obliga a buscar trabajo mientras entabla amistad con Katie, una madre soltera en una situación similar.",
        "screenings": []
    },
    {
        "id": "felices-16",
        "title": "Felices 16",
        "originalTitle": "Sweet Sixteen",
        "poster": "images/felices-16.jpg",
        "director": "Ken Loach",
        "cast": [
            "Martin Compston",
            "Annmarie Fulton",
            "William Ruane",
            "Michelle Abercromby"
        ],
        "year": 2002,
        "duration": 106,
        "country": "Reino Unido, Alemania, España",
        "genres": [
            "Drama",
            "Crimen"
        ],
        "synopsis": "Liam es un adolescente de 15 años de Greenock que sueña con reunir dinero suficiente para comprar un hogar donde vivir junto a su madre cuando esta salga de prisión. Para lograrlo se adentra en el peligroso mundo del tráfico de drogas local.",
        "screenings": []
    },
    {
        "id": "leones-por-corderos",
        "title": "Leones por corderos",
        "originalTitle": "Lions for Lambs",
        "poster": "images/leones-por-corderos.jpg",
        "director": "Robert Redford",
        "cast": [
            "Robert Redford",
            "Meryl Streep",
            "Tom Cruise",
            "Peter Sarsgaard",
            "Andrew Garfield"
        ],
        "year": 2007,
        "duration": 92,
        "country": "Estados Unidos",
        "genres": [
            "Drama",
            "Thriller"
        ],
        "synopsis": "Tres historias entrelazadas exploran las consecuencias de la guerra de Afganistán: un congresista ambicioso que concede una entrevista exclusiva a una veterana periodista, un profesor universitario que intenta motivar a un brillante alumno y dos soldados atrapados en territorio enemigo.",
        "screenings": []
    },
    {
        "id": "berdea",
        "title": "Berdea",
        "originalTitle": "Berdea",
        "poster": "images/berdea.jpg",
        "director": "Oihane Ruiz",
        "cast": [
            "Oihane Ruiz",
            "Ane Barrutia",
            "Elena Aranda",
            "Guillermo Ruiz De Erentxun"
        ],
        "year": 2025,
        "duration": 67,
        "country": "España",
        "genres": [
            "Documental",
            "Medioambiente"
        ],
        "synopsis": "La madera es el material del futuro. Con esa idea como punto de partida, la arquitecta Oihane Ruiz y la paisajista Ane Barrutia recorren el ciclo de la madera en su Euskadi natal —del bosque a la industria— en busca de respuestas: ¿qué bosque dejaremos a las generaciones futuras?, ¿quién define hoy el bosque del mañana?",
        "screenings": []
    },
    {
        "id": "cristal-oscuro",
        "title": "Cristal Oscuro",
        "originalTitle": "The Dark Crystal",
        "poster": "images/cristal-oscuro.jpg",
        "director": "Jim Henson, Frank Oz",
        "cast": [
            "Jim Henson",
            "Kathryn Mullen",
            "Frank Oz",
            "Dave Goelz"
        ],
        "year": 1982,
        "duration": 93,
        "country": "Estados Unidos",
        "genres": [
            "Fantástico",
            "Aventura",
            "Animación"
        ],
        "synopsis": "En un planeta lejano, un joven Gelfling llamado Jen emprende una peligrosa búsqueda para encontrar el fragmento perdido del Cristal Oscuro y restaurar el equilibrio en su mundo antes de que expire la Conjunción de los tres soles.",
        "screenings": [
            {
                "cinema": "Cineteca Madrid",
                "date": "2026-12-22",
                "time": "18:00"
            }
        ]
    },
//140
    {
        "id": "blue-jasmine",
        "title": "Blue Jasmine",
        "originalTitle": "Blue Jasmine",
        "poster": "images/blue-jasmine.jpg",
        "director": "Woody Allen",
        "cast": [
            "Cate Blanchett",
            "Alec Baldwin",
            "Sally Hawkins",
            "Bobby Cannavale"
        ],
        "year": 2013,
        "duration": 98,
        "country": "Estados Unidos",
        "genres": [
            "Drama",
            "Comedia"
        ],
        "synopsis": "Jasmine, una ama de casa rica de Nueva York que lo ha perdido todo tras la quiebra de su marido, se ve obligada a mudarse a San Francisco a vivir con su hermana Ginger, una mujer de clase trabajadora, e intentar rehacer su vida desde cero.",
        "screenings": []
    },
    {
        "id": "call-me-by-your-name",
        "title": "Call Me by Your Name",
        "originalTitle": "Call Me by Your Name",
        "poster": "images/call-me-by-your-name.jpg",
        "director": "Luca Guadagnino",
        "cast": [
            "Timothée Chalamet",
            "Armie Hammer",
            "Michael Stuhlbarg",
            "Amira Casar"
        ],
        "year": 2017,
        "duration": 132,
        "country": "Estados Unidos, Italia",
        "genres": [
            "Drama",
            "Romance"
        ],
        "synopsis": "En el verano de 1983, en el norte de Italia, Elio Perlman, un joven de 17 años, pasa los días en la villa familiar estudiando música y leyendo. La llegada de Oliver, el nuevo ayudante de su padre, cambiará su vida para siempre.",
        "screenings": []
    },
    {
        "id": "suspiria-2018",
        "title": "Suspiria (2018)",
        "originalTitle": "Suspiria",
        "poster": "images/suspiria-2018.jpg",
        "director": "Luca Guadagnino",
        "cast": [
            "Dakota Johnson",
            "Tilda Swinton",
            "Mia Goth",
            "Chloe Grace Moretz"
        ],
        "year": 2018,
        "duration": 152,
        "country": "Italia, Estados Unidos",
        "genres": [
            "Terror",
            "Misterio",
            "Thriller"
        ],
        "synopsis": "Susie Bannion, una joven bailarina estadounidense, viaja a Berlín en los años 70 para audicionar en la prestigiosa compañía de danza Markos. Tras ser aceptada, descubre que la escuela esconde oscuros e inquietantes secretos relacionados con la brujería.",
        "screenings": []
    },
    {
        "id": "emilia-perez",
        "title": "Emilia Pérez",
        "originalTitle": "Emilia Pérez",
        "poster": "images/emilia-perez.jpg",
        "director": "Jacques Audiard",
        "cast": [
            "Zoe Saldaña",
            "Karla Sofía Gascón",
            "Selena Gomez",
            "Adriana Paz"
        ],
        "year": 2024,
        "duration": 132,
        "country": "Francia",
        "genres": [
            "Musical",
            "Drama",
            "Comedia"
        ],
        "synopsis": "Rita, una abogada sobrecualificada e infravalorada en un gran bufete de México, recibe una oferta inesperada: ayudar al temido líder de un cártel a retirarse del negocio y realizar el proceso de afirmación de género que siempre ha deseado.",
        "screenings": []
    },
    {
        "id": "august-so-tragic-and-tender",
        "title": "August: So Tragic and Tender",
        "originalTitle": "August: So Tragic and Tender",
        "poster": "images/august-so-tragic-and-tender.jpg",
        "director": "Bruno Lázaro",
        "cast": [
            "Ingrid García-Jonsson",
            "Fernando Tielve",
            "Carlos Camino",
            "Ahmed Mohamed Fadel (el Rubio)"
        ],
        "year": 2024,
        "duration": 80,
        "country": "España, Canadá",
        "genres": [
            "Drama",
            "Misterio",
            "Thriller"
        ],
        "synopsis": "Erica, una documentalista, busca a su novio Marc tras su misteriosa desaparición en parapente en las costas del sur de España. Durante la angustiosa búsqueda junto al mejor amigo de Marc, se desatan tensiones y dilemas entre la realidad, el deseo y lo paranormal.",
        "screenings": []
    },
    {
        "id": "carriage-trade",
        "title": "Carriage Trade",
        "originalTitle": "Carriage Trade",
        "poster": "images/carriage-trade.jpg",
        "director": "Warren Sonbert",
        "cast": [],
        "year": 1972,
        "duration": 61,
        "country": "Estados Unidos",
        "genres": [
            "Experimental",
            "Documental"
        ],
        "synopsis": "Pieza histórica de videoarte mudo (sin sonido ni música). Un montaje rítmico e hipnótico de fragmentos en 16mm grabados en viajes por todo el mundo, explorando el lenguaje visual y el movimiento sin narrativa tradicional.",
        "screenings": []
    },
    {
        "id": "la-sexta-parte-del-mundo-1926",
        "title": "La sexta parte del mundo",
        "originalTitle": "Shestaya chast mira",
        "poster": "images/la-sexta-parte-del-mundo.jpg",
        "director": "Dziga Vertov",
        "cast": [],
        "year": 1926,
        "duration": 73,
        "country": "Unión Soviética",
        "genres": [
            "Documental",
            "Clásico"
        ],
        "synopsis": "Obra cumbre del cine documental mudo soviético. A través de un montaje innovador y sinfónico de noticiarios y archivos de viajes, explora la inmensa diversidad de pueblos, culturas, paisajes e industrias que componían la antigua URSS en la década de 1920.",
        "screenings": []
    },
    {
        "id": "marnie-la-ladrona-1964",
        "title": "Marnie, la ladrona",
        "originalTitle": "Marnie",
        "poster": "images/marnie-la-ladrona.jpg",
        "director": "Alfred Hitchcock",
        "cast": [
            "Tippi Hedren",
            "Sean Connery",
            "Diane Baker",
            "Martin Gabel"
        ],
        "year": 1964,
        "duration": 130,
        "country": "Estados Unidos",
        "genres": [
            "Thriller",
            "Misterio",
            "Drama",
            "Clásico"
        ],
        "synopsis": "Marnie es una ladrona compulsiva que aprovecha su trabajo como secretaria para robar. Cuando Mark Rutland la contrata y descubre su secreto, cede a un impulso inexplicable: decide casarse con ella para desentrañar los oscuros traumas del pasado que provocan su comportamiento.",
        "screenings": []
    },
    {
        "id": "escrito-sobre-el-viento-1956",
        "title": "Escrito sobre el viento",
        "originalTitle": "Written on the Wind",
        "poster": "images/escrito-sobre-el-viento.jpg",
        "director": "Douglas Sirk",
        "cast": [
            "Rock Hudson",
            "Lauren Bacall",
            "Robert Stack",
            "Dorothy Malone"
        ],
        "year": 1956,
        "duration": 99,
        "country": "Estados Unidos",
        "genres": [
            "Drama",
            "Romance",
            "Clásico"
        ],
        "synopsis": "Kyle Hadley, un magnate del petróleo, y Mitch Wayne, su mejor amigo, se enamoran de la secretaria Lucy Moore. Aunque Kyle es un alcohólico irresponsable, se casa con ella. Tras un año, Kyle parece transformado, pero los celos y pasiones no tardarán en desatarse.",
        "screenings": []
    },
    {
        "id": "smog-en-tu-corazon-2022",
        "title": "Smog en tu corazón",
        "originalTitle": "Smog en tu corazón",
        "poster": "images/smog-en-tu-corazon.jpg",
        "director": "Lucía Seles",
        "cast": [
            "Martín Aletta",
            "Gabriela Ditisheim",
            "Laura Nevole",
            "Pablo Ragoni"
        ],
        "year": 2022,
        "duration": 112,
        "country": "Argentina",
        "genres": [
            "Comedia",
            "Drama"
        ],
        "synopsis": "Cinco personas trabajan en un club de tenis argentino: el dueño, la profesora, un nuevo empleado, el contador y el tímido gerente. Las tensiones y el caos estallan cuando deciden organizar una peregrinación omitiendo invitar a uno de ellos en este melodrama anárquico de culto.",
        "screenings": []
    },
//150
    {
        "id": "saturdays-disorders-2022",
        "title": "Saturdays Disorders",
        "originalTitle": "Saturdays Disorders",
        "poster": "images/saturdays-disorders.jpg",
        "director": "Lucía Seles",
        "cast": [
            "Ignacio Sánchez Mestre",
            "Gabriela Ditisheim",
            "Martín Aletta",
            "Laura Nevole",
            "Pablo Ragoni"
        ],
        "year": 2022,
        "duration": 97,
        "country": "Argentina",
        "genres": [
            "Comedia",
            "Drama"
        ],
        "synopsis": "En esta secuela de 'Smog en tu corazón', Luján se emprende en una surrealista peregrinación llena de rarezas urbanas. Mientras tanto, en el club de tenis local se intenta organizar un torneo donde insólitamente solo se han inscrito dos participantes.",
        "screenings": []
    },
    {
        "id": "weak-rangers-2022",
        "title": "Weak Rangers",
        "originalTitle": "Weak Rangers",
        "poster": "images/weak-rangers.jpg",
        "director": "Lucía Seles",
        "cast": [
            "Martín Aletta",
            "Gabriela Ditisheim",
            "Laura Nevole",
            "Pablo Ragoni",
            "Ignacio Sánchez Mestre"
        ],
        "year": 2022,
        "duration": 128,
        "country": "Argentina",
        "genres": [
            "Comedia",
            "Drama"
        ],
        "synopsis": "El partido final de la 'trilogía del tenis' afila al máximo el humor y desencadena todos los dramas entre el propietario y los empleados del complejo, sumando notas de melancolía y nuevos personajes a este insólito viacrucis.",
        "screenings": []
    },
    {
        "id": "the-urgency-of-death-2023",
        "title": "The Urgency of Death",
        "originalTitle": "The Urgency of Death",
        "poster": "images/the-urgency-of-death.jpg",
        "director": "Lucía Seles",
        "cast": [
            "Gonzalo García-Pelayo",
            "Gabriela Ditisheim",
            "Lara Sol Gaudini",
            "Pablo Ragoni",
            "Martín Aletta"
        ],
        "year": 2023,
        "duration": 125,
        "country": "Argentina",
        "genres": [
            "Comedia",
            "Drama"
        ],
        "synopsis": "Un relato singular e inclasificable en una ciudad de La Plata nada convencional. Seles despliega de nuevo sus diálogos anárquicos, tensiones cotidianas y humor excéntrico en torno a la memoria, las obsesiones y los vínculos humanos.",
        "screenings": []
    },
    {
        "id": "rezar-como-queria",
        "title": "Rezar como quería",
        "originalTitle": "Rezar como quería",
        "poster": "images/rezar-como-queria.jpg",
        "director": "Lucía Seles",
        "cast": [
            "Lucía Seles"
        ],
        "year": 2023,
        "duration": 60,
        "country": "Argentina",
        "genres": [
            "Documental",
            "Experimental"
        ],
        "synopsis": "Obra íntima e inclasificable articulada a través de archivos, recuerdos y narraciones particulares sobre la memoria, la música y las vivencias personales, presentada dentro del ciclo dedicado a la cineasta argentina.",
        "screenings": []
    },
    {
        "id": "fire-supply-2024",
        "title": "Fire Supply",
        "originalTitle": "Fire Supply",
        "poster": "images/fire-supply.jpg",
        "director": "Lucía Seles",
        "cast": [
            "Martín Aletta",
            "Gabriela Ditisheim",
            "Laura Nevole",
            "Susana Pampín",
            "Pablo Ragoni"
        ],
        "year": 2024,
        "duration": 156,
        "country": "Argentina",
        "genres": [
            "Comedia",
            "Drama"
        ],
        "synopsis": "Un joven de la provincia de San Juan descubre la admiración que su madre siente por el dueño de una pista de patinaje sobre hielo y la invita a Buenos Aires para conocerlo, desencadenando nuevos enredos en esta cómica entrega de Lucía Seles.",
        "screenings": []
    },
    {
        "id": "terminal-young-2023",
        "title": "Terminal Young",
        "originalTitle": "Terminal Young",
        "poster": "images/terminal-young.jpg",
        "director": "Lucía Seles",
        "cast": [
            "Ignacio Sánchez Mestre",
            "Susana Pampín",
            "Laura Nevole",
            "Pablo Ragoni",
            "Gabriela Ditisheim"
        ],
        "year": 2023,
        "duration": 128,
        "country": "Argentina",
        "genres": [
            "Comedia",
            "Drama"
        ],
        "synopsis": "Una mujer que sufrió un incidente del pasado mantiene una relación con un inseguro músico de jazz de Ramos Mejía. Pese a las tensiones y peculiaridades de su entorno, afronta la vida con renovada fuerza en esta particular comedia de enredos urbanos.",
        "screenings": []
    },
    {
        "id": "lejos-de-los-arboles-1972",
        "title": "Lejos de los árboles",
        "originalTitle": "Lejos de los árboles",
        "poster": "images/lejos-de-los-arboles.jpg",
        "director": "Jacinto Esteva",
        "cast": [],
        "year": 1972,
        "duration": 99,
        "country": "España",
        "genres": [
            "Documental",
            "Clásico"
        ],
        "synopsis": "Una fascinante colección en blanco y negro sobre la España más oculta a través de sus ritos y fiestas populares. Jacinto Esteva muestra un retrato duro y revelador de las costumbres rústicas del folclore regional, muchas de ellas profundamente vinculadas a la religión, la violencia y la muerte.",
        "screenings": []
    },
    {
        "id": "its-for-you-bruno-lazaro",
        "title": "It's for You!",
        "originalTitle": "It's for You!",
        "poster": "images/its-for-you.jpg",
        "director": "Bruno Lázaro",
        "cast": [
            "Joris Jarsky",
            "Sundra Rue Ros",
            "Edith Tankus",
            "Debra Felstead"
        ],
        "year": 2002,
        "duration": 94,
        "country": "Canadá, España",
        "genres": [
            "Drama",
            "Romance"
        ],
        "synopsis": "Julián regresa a Toronto tras un apasionado romance en Barcelona con Sundra, una modelo a la que decide enviar vídeocartas diarias para mantener viva la relación. Al descubrir que ella tiene otro amante, Sundra le propone mantener el contacto a distancia enviándose las grabaciones de sus nuevas experiencias íntimas.",
        "screenings": []
    },
    {
        "id": "runa-simi-2026",
        "title": "Runa Simi",
        "originalTitle": "Runa Simi",
        "poster": "images/runa-simi.jpg",
        "director": "Augusto Zegarra",
        "cast": [
            "Fernando Valencia",
            "Dylan Valencia"
        ],
        "year": 2025,
        "duration": 81,
        "country": "Perú",
        "genres": [
            "Documental"
        ],
        "synopsis": "Fernando Valencia, un joven actor de doblaje y activista cusqueño, sueña con doblar 'El Rey León' al quechua para evitar que su lengua caiga en la extinción. Junto a su hijo Dylan, emprende un viaje personal de paternidad y activismo para preservar su herencia cultural.",
        "screenings": []
    },
    {
        "id": "the-bewilderment-of-chile-2024",
        "title": "The Bewilderment of Chile",
        "originalTitle": "The Bewilderment of Chile",
        "poster": "images/the-bewilderment-of-chile.jpg",
        "director": "Lucía Seles",
        "cast": [
            "Martín Aletta",
            "Gabriela Ditisheim",
            "Laura Nevole",
            "Pablo Ragoni"
        ],
        "year": 2024,
        "duration": 121,
        "country": "Argentina",
        "genres": [
            "Comedia",
            "Drama"
        ],
        "synopsis": "Un hombre de Lugo termina caminando solo por la estación ferroviaria de La Plata. Su deriva errante se convierte en el hilo conductor para retratar distintas escenas, personajes y momentos cotidianos de la vida en esta ciudad argentina.",
        "screenings": []
    },
//160
    {
        "id": "la-noche-esta-marchandose-ya",
        "title": "La noche está marchándose ya",
        "originalTitle": "La noche está marchándose ya",
        "poster": "images/la-noche-esta-marchandose-ya.jpg",
        "director": "Ramiro Sonzini, Ezequiel Salinas",
        "cast": [
            "Octavio Bertone",
            "Juana Oviedo",
            "Rodrigo Fierro"
        ],
        "year": 2025,
        "duration": 104,
        "country": "Argentina",
        "genres": [
            "Comedia",
            "Drama"
        ],
        "synopsis": "Pelu, treintañero y proyeccionista de un cineclub municipal, es degradado a sereno nocturno. Tras perder su casa, se muda al cine en secreto. Poco a poco, forma una comunidad con un grupo de cuidadores de autos y su mejor amiga, mientras una crisis generalizada amenaza con cerrar el cine y destruir su pequeño refugio.",
        "screenings": []
    },
    {
        "id": "as-cidades-e-as-trocas-2014",
        "title": "As Cidades e as Trocas",
        "originalTitle": "As Cidades e as Trocas",
        "poster": "images/as-cidades-e-as-trocas.jpg",
        "director": "Pedro Pinho, Luísa Homem",
        "cast": [],
        "year": 2014,
        "duration": 138,
        "country": "Portugal",
        "genres": [
            "Documental"
        ],
        "synopsis": "En 2008, el boom turístico de Cabo Verde se frena por la falta de arena para hormigón, desatando el envío de barcos cargados desde Mauritania. Partiendo de Lisboa en un carguero, la película recorre esta ruta atlántica para poner de manifiesto las profundas transformaciones físicas y sociales que estos intercambios generan en el paisaje.",
        "screenings": []
    },
    {
        "id": "la-risa-y-la-navaja-version-integral",
        "title": "La risa y la navaja (versión integral)",
        "originalTitle": "O Riso e a Faca",
        "poster": "images/la-risa-y-la-navaja.jpg",
        "director": "Pedro Pinho",
        "cast": [
            "Sérgio Coragem",
            "Cleo Diára",
            "Jonathan Guilherme"
        ],
        "year": 2025,
        "duration": 330,
        "country": "Portugal",
        "genres": [
            "Drama"
        ],
        "synopsis": "Sergio viaja a África Occidental como ingeniero ambiental para construir una carretera entre el desierto y la selva. Allí entabla una relación compleja con dos lugareños, Diara y Gui, mientras descubre detalles sobre la misteriosa desaparición del ingeniero italiano que le precedió en el puesto.",
        "screenings": []
    },
    {
        "id": "canciller-el-templo-del-rock",
        "title": "Canciller, el templo del rock",
        "originalTitle": "Canciller, el templo del rock",
        "poster": "images/canciller-el-templo-del-rock.jpg",
        "director": "Vicente Martín Terán",
        "cast": [
            "Armando de Castro",
            "Jero Ramiro",
            "Leonor Marchessi"
        ],
        "year": 2025,
        "duration": 90,
        "country": "España",
        "genres": [
            "Documental",
            "Música"
        ],
        "synopsis": "Un recorrido por la historia de la mítica Sala Canciller de Madrid, templo clave para la escena del rock duro y el heavy metal en la España de los 80. A través de imágenes históricas y testimonios de la época, el documental repasa el impacto cultural y el ambiente único de un local que marcó a toda una generación.",
        "screenings": []
    },
    {
        "id": "el-silencio-de-otros-2018",
        "title": "El silencio de otros",
        "originalTitle": "El silencio de otros",
        "poster": "images/el-silencio-de-otros.jpg",
        "director": "Almudena Carracedo, Robert Bahar",
        "cast": [],
        "year": 2018,
        "duration": 96,
        "country": "España",
        "genres": [
            "Documental"
        ],
        "synopsis": "Filmada a lo largo de seis años con un estilo directo e intimista, la película revela la épica lucha de las víctimas de la dictadura de Franco para romper el 'pacto del olvido'. El documental sigue a los supervivientes mientras organizan la 'Querella Argentina' para llevar ante la justicia los crímenes de lesa humanidad en un país dividido por la amnesia estatal.",
        "screenings": []
    },
    {
        "id": "we-die-bruno-lazaro",
        "title": "We Die",
        "originalTitle": "We Die",
        "poster": "images/we-die.jpg",
        "director": "Rebeca Sánchez",
        "cast": [],
        "year": 1998,
        "duration": 70,
        "country": "Canadá, España",
        "genres": [
            "Documental",
            "Experimental"
        ],
        "synopsis": "Una reflexión sobre la concepción mágico-realista de la muerte en tres comunidades singulares: los Tana Toraja en Indonesia, las viudas de Vrindaban en India y los mayas de Pomuch en México. A través de sus ritos mortuorios y tradiciones, la película recorre la espera, el fallecimiento y el duelo para comprender cómo conviven con el final de la vida.",
        "screenings": []
    },
    {
        "id": "la-berma-2024",
        "title": "La berma",
        "originalTitle": "La Berma",
        "poster": "images/la-berma.jpg",
        "director": "Agustín Domínguez",
        "cast": [
            "Yauguiha Mohamed Embarec",
            "Matamulana Sidi Brahim"
        ],
        "year": 2026,
        "duration": 90,
        "country": "España, Sáhara Occidental",
        "genres": [
            "Documental"
        ],
        "synopsis": "La historia de Yauguiha Mohamed Embarec, una joven refugiada saharaui y bióloga que trabaja desminando en la barrera militar operativa más larga del planeta. A lo largo de sus 2.720 km de longitud hay escondidas más de 10 millones de minas, convirtiendo este territorio en una de las zonas más peligrosas del mundo y retratando la resistencia y el liderazgo femenino del pueblo saharaui.",
        "screenings": []
    },
    {
        "id": "retrato-de-una-mujer-en-llamas",
        "title": "Retrato de una mujer en llamas",
        "originalTitle": "Portrait de la jeune fille en feu",
        "poster": "images/retrato-de-una-mujer-en-llamas.jpg",
        "director": "Céline Sciamma",
        "cast": [
            "Noémie Merlant",
            "Adèle Haenel",
            "Luàna Bajrami"
        ],
        "year": 2019,
        "duration": 120,
        "country": "Francia",
        "genres": [
            "Drama",
            "Romance"
        ],
        "synopsis": "Francia, 1770. Marianne, una pintora, recibe un encargo que consiste en realizar el retrato de bodas de Héloïse, una joven que acaba de dejar el convento y que tiene serias dudas respecto a su próximo matrimonio. Marianne tiene que retratarla sin su conocimiento, por lo que se dedica a investigarla a diario.",
        "screenings": []
    },
    {
        "id": "copying-beethoven",
        "title": "Copying Beethoven",
        "originalTitle": "Copying Beethoven",
        "poster": "images/copying-beethoven.jpg",
        "director": "Agnieszka Holland",
        "cast": [
            "Ed Harris",
            "Diane Kruger",
            "Matthew Goode",
            "Phyllida Law",
            "Ralph Riach"
        ],
        "year": 2006,
        "duration": 104,
        "country": "Estados Unidos",
        "genres": [
            "Biografía",
            "Drama",
            "Música"
        ],
        "synopsis": "En la Viena de 1824, Beethoven se encuentra preparando el estreno de su Novena Sinfonía mientras lucha contra su creciente sordera. Anna Holtz, una joven estudiante de composición, comienza a trabajar como su copista y se convierte en una figura fundamental durante uno de los momentos más importantes de su carrera.",
        "screenings": []
    },
    {
        "id": "el-piano",
        "title": "El piano",
        "originalTitle": "The Piano",
        "poster": "images/el-piano.jpg",
        "director": "Jane Campion",
        "cast": [
            "Holly Hunter",
            "Harvey Keitel",
            "Sam Neill",
            "Anna Paquin"
        ],
        "year": 1993,
        "duration": 121,
        "country": "Australia, Francia, Nueva Zelanda",
        "genres": [
            "Drama",
            "Romance"
        ],
        "synopsis": "En la década de 1850, Ada, una mujer muda desde niña, viaja desde Escocia hasta Nueva Zelanda junto a su hija Flora y su piano para contraer un matrimonio concertado. Cuando su marido se niega a llevar el piano a casa y decide venderlo, Ada establece un particular acuerdo con George Baines, el hombre que lo ha comprado.",
        "screenings": []
    },
//170
    {
        "id": "master-and-commander",
        "title": "Master and Commander: Al otro lado del mundo",
        "originalTitle": "Master and Commander: The Far Side of the World",
        "poster": "images/master-and-commander.jpg",
        "director": "Peter Weir",
        "cast": [
            "Russell Crowe",
            "Paul Bettany",
            "James D'Arcy",
            "Edward Woodall"
        ],
        "year": 2003,
        "duration": 138,
        "country": "Estados Unidos",
        "genres": [
            "Aventura",
            "Acción",
            "Drama"
        ],
        "synopsis": "Durante las guerras napoleónicas, el audaz capitán británico Jack Aubrey y el doctor y naturalista Stephen Maturin lideran al HMS Surprise en una encarnizada persecución por los océanos contra un buque de guerra corsario francés.",
        "screenings": []
    },
    {
        "id": "el-sexto-sentido-1929",
        "title": "El sexto sentido",
        "originalTitle": "El sexto sentido",
        "poster": "images/el-sexto-sentido.jpg",
        "director": "Nemesio M. Sobrevila, Eusebio Fernández Ardavín",
        "cast": [
            "Enrique Durán",
            "Faustino Bretaño",
            "María Anaya"
        ],
        "year": 1929,
        "duration": 100,
        "country": "España",
        "genres": [
            "Drama",
            "Comedia",
            "Experimental",
            "Cine mudo"
        ],
        "synopsis": "Dos parejas atraviesan problemas en sus matrimonios y los dos amigos, Carlos y León, los afrontan de modos muy distintos debido a su opuesto talante. Para animar a su amigo pesimista, Carlos le lleva a conocer a Kamus, quien acaba de comprarse una cámara de cine. Rareza mayúscula de la vanguardia española restaurada por la Filmoteca Española. La sesión incluye la proyección previa del cortometraje documental 'Estampas 1932' de José Val del Omar.",
        "screenings": []
    },
    {
        "id": "fort-apache-1948",
        "title": "Fort Apache",
        "originalTitle": "Fort Apache",
        "poster": "images/fort-apache.jpg",
        "director": "John Ford",
        "cast": [
            "John Wayne",
            "Henry Fonda",
            "Shirley Temple",
            "John Agar",
            "Pedro Armendáriz",
            "Ward Bond",
            "Victor McLaglen"
        ],
        "year": 1948,
        "duration": 128,
        "country": "Estados Unidos",
        "genres": [
            "Western"
        ],
        "synopsis": "Tras la Guerra de Secesión, el general Owen Thursday ha sido degradado a coronel y destinado a un fuerte situado en el desierto de Arizona. Allí toma el mando del cuartel frente a unos soldados habituados a tratar y luchar contra los apaches mescaleros. Su rigidez militar, su soberbia y su desconcierto ante las costumbres locales chocan con la experiencia del capitán Kirby York, abocando a las tropas a un trágico enfrentamiento contra el jefe Cochise por la búsqueda de gloria personal.",
        "screenings": []
    },
    {
        "id": "martin-hache-1997",
        "title": "Martín (Hache)",
        "originalTitle": "Martín (Hache)",
        "poster": "images/martin-hache.jpg",
        "director": "Adolfo Aristarain",
        "cast": [
            "Federico Luppi",
            "Juan Diego Botto",
            "Cecilia Roth",
            "Eusebio Poncela"
        ],
        "year": 1997,
        "duration": 130,
        "country": "España, Argentina",
        "genres": [
            "Drama"
        ],
        "synopsis": "Martín Echenique es un cineasta argentino que lleva veinte años viviendo en Madrid. Tras sufrir su hijo de 19 años (Hache) una sobredosis en Buenos Aires, su exmujer le pide que se haga cargo del joven. Padre e hijo emprenden una convivencia forzada en España, donde también les esperan Alicia, la amante de Martín, y Dante, su mejor amigo y actor hedonista, poniendo a prueba los vínculos familiares y la incapacidad de amar sin miedo al dolor.",
        "screenings": []
    },
    {
        "id": "notre-musique-2004",
        "title": "Notre Musique",
        "originalTitle": "Notre Musique",
        "poster": "images/notre-musique.jpg",
        "director": "Jean-Luc Godard",
        "cast": [
            "Sara Adler",
            "Nade Dieu",
            "Rony Kramer"
        ],
        "year": 2004,
        "duration": 80,
        "country": "Francia, Suiza",
        "genres": [
            "Drama",
            "Ensayo"
        ],
        "synopsis": "La película se estructura en tres partes inspiradas en la Divina Comedia de Dante: Infierno, Purgatorio y Paraíso. El Infierno se compone de un montaje impactante de imágenes de guerras reales y ficticias que muestran la violencia histórica y la destrucción, mientras el célebre cineasta examina la brutalidad de los conflictos a lo largo de los segmentos.",
        "screenings": []
    },
    {
        "id": "variety-1983",
        "title": "Variety",
        "originalTitle": "Variety",
        "poster": "images/variety.jpg",
        "director": "Bette Gordon",
        "cast": [
            "Sandy McLeod",
            "Will Patton",
            "Luis Guzmán"
        ],
        "year": 1983,
        "duration": 100,
        "country": "Reino Unido, Alemania, Estados Unidos",
        "genres": [
            "Drama",
            "Thriller",
            "Cine independiente"
        ],
        "synopsis": "Christine consigue trabajo como taquillera de un cine porno en Times Square. En lugar de sentir rechazo por ese mundo marginal, poco a poco irá desarrollando una obsesión por la sordidez del sexo que amenazará con consumirla, a la vez que siente una fuerte atracción por un cliente habitual. La narrativa detectivesca que floreció en los años cuarenta se fusiona con este vibrante escenario ochentero, mezclando el Hollywood clásico con el cine independiente.",
        "screenings": []
    },
    {
        "id": "tiempo-de-revancha-1981",
        "title": "Tiempo de revancha",
        "originalTitle": "Tiempo de revancha",
        "poster": "images/tiempo-de-revancha.jpg",
        "director": "Adolfo Aristarain",
        "cast": [
            "Federico Luppi",
            "Haydée Padilla",
            "Julio De Grazia",
            "Ulises Dumont"
        ],
        "year": 1981,
        "duration": 108,
        "country": "Argentina",
        "genres": [
            "Thriller",
            "Drama"
        ],
        "synopsis": "Un ex-sindicalista y experto en explosivos entra a trabajar en una peligrosa empresa minera. Junto a otros compañeros traza un plan para simular un accidente y conseguir una gran indemnización, pero la tragedia se desata y se ve obligado a hacerse pasar por mudo para enfrentarse en solitario a una corporación despiadada.",
        "screenings": []
    },
    {
        "id": "vida-en-sombras-1948",
        "title": "Vida en sombras",
        "originalTitle": "Vida en sombras",
        "poster": "images/vida-en-sombras.jpg",
        "director": "Lorenzo Llobet Gràcia",
        "cast": [
            "Fernando Fernán Gómez",
            "María Dolores Pradera",
            "Ana Esmeralda"
        ],
        "year": 1948,
        "duration": 75,
        "country": "España",
        "genres": [
            "Drama",
            "Cine dentro del cine"
        ],
        "synopsis": "Homenaje absoluto al séptimo arte a través de la vida de un fotógrafo y cinéfilo barcelonés cuya existencia discurre en paralelo a la historia del cine y a los acontecimientos políticos y sociales de España, desde principios de siglo hasta la posguerra.",
        "screenings": []
    },
    {
        "id": "boat-people-1982",
        "title": "Boat People",
        "originalTitle": "Tau sun yau",
        "poster": "images/boat-people.jpg",
        "director": "Ann Hui",
        "cast": [
            "George Lam",
            "Cora Miao",
            "Andy Lau"
        ],
        "year": 1982,
        "duration": 103,
        "country": "Hong Kong",
        "genres": [
            "Drama"
        ],
        "synopsis": "El fotoperiodista japonés Akutagawa Shiomi viaja a Vietnam tras la unificación para retratar la supuesta prosperidad del nuevo régimen socialista. Sin embargo, tras la fachada oficial descubre la cruda realidad de los campos de reeducación, la miseria y el drama desesperado de los refugiados.",
        "screenings": []
    },
    {
        "id": "la-rosa-purpura-de-el-cairo-1985",
        "title": "La rosa púrpura de El Cairo",
        "originalTitle": "The Purple Rose of Cairo",
        "poster": "images/la-rosa-purpura-de-el-cairo.jpg",
        "director": "Woody Allen",
        "cast": [
            "Mia Farrow",
            "Jeff Daniels",
            "Danny Aiello"
        ],
        "year": 1985,
        "duration": 82,
        "country": "Estados Unidos",
        "genres": [
            "Comedia",
            "Fantasía",
            "Romance"
        ],
        "synopsis": "En plena Gran Depresión, una camarera de Nueva Jersey acude al cine para escapar de su gris realidad y de su infeliz matrimonio. Una noche, el protagonista de la película que está viendo cruza la pantalla del cine y se baja del atril para conocerla, desatando una fantasía romántica inolvidable.",
        "screenings": []
    },
//180
    {
        "id": "mirages-de-paris-1933",
        "title": "Mirages de Paris",
        "originalTitle": "Mirages de Paris",
        "poster": "images/mirages-de-paris.jpg",
        "director": "Fëdor Ocep",
        "cast": [
            "Jacqueline Francell",
            "Roger Tréville",
            "Alice Tissot",
            "Colette Darfeuil"
        ],
        "year": 1933,
        "duration": 77,
        "country": "Francia, Alemania",
        "genres": [
            "Comedia",
            "Drama",
            "Musical"
        ],
        "synopsis": "Madeleine Duchanel, una joven de provincias convencida de que está destinada a triunfar en los escenarios, se escapa a París para perseguir sus sueños de fama. Allí descubre un mundo mucho más duro de lo que imaginaba, moviéndose entre pensiones miserables, timadores y delincuentes.",
        "screenings": []
    },
    {
        "id": "generacion-1955",
        "title": "Generación",
        "originalTitle": "Pokolenie",
        "poster": "images/generacion.jpg",
        "director": "Andrzej Wajda",
        "cast": [
            "Tadeusz Łomnicki",
            "Urszula Modrzyńska",
            "Tadeusz Janczar"
        ],
        "year": 1955,
        "duration": 87,
        "country": "Polonia",
        "genres": [
            "Drama",
            "Bélico"
        ],
        "synopsis": "Ambientada en la Varsovia ocupada de 1943, la película tiene como protagonista a Stach Mazur, un muchacho de un suburbio de barracas que pasa del pequeño hurto de carbón en los trenes alemanes al compromiso armado con la resistencia comunista, guiado por el viejo obrero Sekuła. Ópera prima de Wajda que retrata la maduración forzosa de una juventud marcada por la guerra.",
        "screenings": []
    },
    {
        "id": "el-moderno-sherlock-holmes-1924",
        "title": "El moderno Sherlock Holmes",
        "originalTitle": "Sherlock Jr.",
        "poster": "images/el-moderno-sherlock-holmes.jpg",
        "director": "Buster Keaton",
        "cast": [
            "Buster Keaton",
            "Kathryn McGuire",
            "Joe Keaton"
        ],
        "year": 1924,
        "duration": 45,
        "country": "Estados Unidos",
        "genres": [
            "Comedia",
            "Cine mudo"
        ],
        "synopsis": "Un proyeccionista de cine que aspira a convertirse en detective privado es acusado injustamente por un rival sin escrúpulos de robar un reloj de bolsillo. Mientras duerme profundamente en la cabina de proyección, su espíritu se separa de su cuerpo y entra literalmente dentro de la película para intentar salvar a su amada y resolver el misterio.",
        "screenings": []
    },
    {
        "id": "made-in-hong-kong-1997",
        "title": "Made in Hong Kong",
        "originalTitle": "Xiang gang zhi zao",
        "poster": "images/made-in-hong-kong.jpg",
        "director": "Fruit Chan",
        "cast": [
            "Sam Lee",
            "Neiky Yip",
            "Wun Lai Tun",
            "Tam Suet-Mei"
        ],
        "year": 1997,
        "duration": 108,
        "country": "Hong Kong",
        "genres": [
            "Drama",
            "Cine independiente"
        ],
        "synopsis": "Rodada de manera totalmente independiente con película caducada justo antes de la devolución de Hong Kong a China, la historia sigue a Autumn Moon, un joven matón de poca monta de los bajos fondos urbanos, cuya vida cambia al entablar relación con una chica enferma y una estudiante suicida.",
        "screenings": []
    },
    {
        "id": "la-legion-invencible-1949",
        "title": "La legión invencible",
        "originalTitle": "She Wore a Yellow Ribbon",
        "poster": "images/la-legion-invencible.jpg",
        "director": "John Ford",
        "cast": [
            "John Wayne",
            "Joanne Dru",
            "John Agar",
            "Ben Johnson"
        ],
        "year": 1949,
        "duration": 103,
        "country": "Estados Unidos",
        "genres": [
            "Western"
        ],
        "synopsis": "Poco después de la derrota de Custer en Little Big Horn, un veterano capitán de caballería próximo a jubilarse afronta su última y delicada misión en la frontera: evitar a toda costa un levantamiento general de las tribus indias tras unificar sus fuerzas.",
        "screenings": []
    },
    {
        "id": "matinee-1993",
        "title": "Matinee",
        "originalTitle": "Matinee",
        "poster": "images/matinee.jpg",
        "director": "Joe Dante",
        "cast": [
            "John Goodman",
            "Cathy Moriarty",
            "Simon Fenton",
            "Omri Katz"
        ],
        "year": 1993,
        "duration": 99,
        "country": "Estados Unidos",
        "genres": [
            "Comedia",
            "Cine dentro del cine"
        ],
        "synopsis": "En plena crisis de los misiles de Cuba, un astuto y extravagante productor de cine de serie B llega a un pueblo costero de Florida para estrenar su última película de terror de bajo presupuesto, revolucionando a los adolescentes locales con efectos especiales en directo y una campaña publicitaria inolvidable.",
        "screenings": []
    },
    {
        "id": "twin-dragons-1992",
        "title": "Twin Dragons",
        "originalTitle": "Shuang long hui",
        "poster": "images/twin-dragons.jpg",
        "director": "Ringo Lam, Tsui Hark",
        "cast": [
            "Jackie Chan",
            "Maggie Cheung",
            "Teddy Robin",
            "Sylvia Chang"
        ],
        "year": 1992,
        "duration": 104,
        "country": "Hong Kong",
        "genres": [
            "Acción",
            "Comedia"
        ],
        "synopsis": "Divertida comedia de enredos y artes marciales dirigida por dos grandes del cine de Hong Kong. Dos hermanos gemelos separados al nacer llevan vidas totalmente opuestas: uno es un prestigioso director de orquesta y el otro un gamberro callejero. Cuando cruzan sus caminos por casualidad en Hong Kong, se desata el caos absoluto con confusiones de identidad y peleas memorables.",
        "screenings": []
    },
    {
        "id": "una-manana-mejor-1986",
        "title": "Un mañana mejor",
        "originalTitle": "Ying hung boon sik",
        "poster": "images/una-manana-mejor.jpg",
        "director": "John Woo",
        "cast": [
            "Ti Lung",
            "Leslie Cheung",
            "Chow Yun-fat",
            "Emily Chu"
        ],
        "year": 1986,
        "duration": 95,
        "country": "Hong Kong",
        "genres": [
            "Acción",
            "Crimen",
            "Drama"
        ],
        "synopsis": "Obra maestra fundacional del cine de acción de Hong Kong que narra la compleja relación entre un falsificador de billetes arrepentido, su hermano menor (un joven y ambicioso policía) y un leal compañero marcado por la venganza y los códigos de honor de la triada.",
        "screenings": []
    },
    {
        "id": "la-patrulla-de-la-muerte-1957",
        "title": "La patrulla de la muerte",
        "originalTitle": "Kanal",
        "poster": "images/la-patrulla-de-la-muerte.jpg",
        "director": "Andrzej Wajda",
        "cast": [
            "Tadeusz Janczar",
            "Wiola Glinkowna",
            "Andrzej Szalawski",
            "Marek Perepeczko"
        ],
        "year": 1957,
        "duration": 91,
        "country": "Polonia",
        "genres": [
            "Bélico",
            "Drama"
        ],
        "synopsis": "Crónica claustrofóbica y desesperada de los últimos días del Alzamiento de Varsovia en 1944. Un grupo de soldados e insurgentes polacos intenta escapar del cerco y los bombardeos nazis adentrándose en la oscura y laberíntica red de alcantarillado de la ciudad.",
        "screenings": []
    },
    {
        "id": "talking-about-trees-2019",
        "title": "Talking About Trees",
        "originalTitle": "Talking About Trees",
        "poster": "images/talking-about-trees.jpg",
        "director": "Suhaib Gasmelbari",
        "cast": [
            "Manar Al Hilo",
            "Suliman Elnour",
            "Eltayeb Mahdi",
            "Ibrahim Shaddad"
        ],
        "year": 2019,
        "duration": 93,
        "country": "Sudán, Francia, Alemania",
        "genres": [
            "Documental"
        ],
        "synopsis": "Cuatro veteranos cineastas sudaneses y miembros del histórico Sudanese Film Group se reencuentran con el propósito de revivir el cine en su país tras décadas de censura y abandono institucional, intentando reabrir un viejo cine al aire libre en las afueras de Jartum.",
        "screenings": []
    },
//190
    {
        "id": "rio-grande-1950",
        "title": "Río Grande",
        "originalTitle": "Rio Grande",
        "poster": "images/rio-grande.jpg",
        "director": "John Ford",
        "cast": [
            "John Wayne",
            "Maureen O'Hara",
            "Claude Jarman Jr.",
            "Ben Johnson"
        ],
        "year": 1950,
        "duration": 105,
        "country": "Estados Unidos",
        "genres": [
            "Western"
        ],
        "synopsis": "Última entrega de la emblemática trilogía de la caballería de John Ford. Un teniente coronel destinado en la conflictiva frontera del río Grande ve cómo su hijo recién reclutado se alista en su propio regimiento. Con la tensa presencia de su esposa de fondo y las constantes incursiones de los apaches, padre e hijo deberán afrontar sus deberes militares y familiares.",
        "screenings": []
    },
    {
        "id": "las-dos-memorias-2001",
        "title": "Las dos memorias",
        "originalTitle": "Las dos memorias",
        "poster": "images/las-dos-memorias.jpg",
        "director": "Jorge Semprún",
        "cast": [],
        "year": 2001,
        "duration": 125,
        "country": "España, Francia",
        "genres": [
            "Documental"
        ],
        "synopsis": "Documental dirigido por el escritor y político Jorge Semprún que reflexiona sobre la memoria histórica de España, abordando la Guerra Civil y la posterior dictadura franquista a través de testimonios y un profundo análisis político y moral.",
        "screenings": []
    },
    {
        "id": "shirin-2008",
        "title": "Shirin",
        "originalTitle": "Shirin",
        "poster": "images/shirin.jpg",
        "director": "Abbas Kiarostami",
        "cast": [
            "Juliette Binoche",
            "Hanieh Tehrani",
            "Shirin Bina"
        ],
        "year": 2008,
        "duration": 92,
        "country": "Irán",
        "genres": [
            "Drama",
            "Experimental"
        ],
        "synopsis": "Hipnótica y original propuesta en la que la cámara se sitúa fija frente a los rostros de decenas de mujeres iraníes —incluyendo a la actriz Juliette Binoche— mientras asisten en una sala oscura a la representación en audio de un clásico poema trágico persa sobre el amor, reflejando sus emociones cambiantes a través de las expresiones y la mirada.",
        "screenings": []
    },
    {
        "id": "city-on-fire-1987",
        "title": "City on Fire",
        "originalTitle": "Lung fu fong wan",
        "poster": "images/city-on-fire.jpg",
        "director": "Ringo Lam",
        "cast": [
            "Chow Yun-fat",
            "Danny Lee",
            "Sun Yueh",
            "Maria Cordero"
        ],
        "year": 1987,
        "duration": 101,
        "country": "Hong Kong",
        "genres": [
            "Acción",
            "Thriller",
            "Crimen"
        ],
        "synopsis": "Un policía encubierto se infiltra en una peligrosa banda de ladrones de Hong Kong para planificar y frustrar un gran robo a una joyería, vierto se debate entre la lealtad hacia su trabajo y los lazos de hermandad criminal que forja con uno de los atracadores.",
        "screenings": []
    },
    {
        "id": "la-ley-de-la-frontera-1995",
        "title": "La ley de la frontera",
        "originalTitle": "La ley de la frontera",
        "poster": "images/la-ley-de-la-frontera.jpg",
        "director": "Adolfo Aristarain",
        "cast": [
            "Federico Luppi",
            "Pere Ponce",
            "Aitana Sánchez-Gijón",
            "Achero Mañas"
        ],
        "year": 1995,
        "duration": 115,
        "country": "España, Argentina",
        "genres": [
            "Aventuras",
            "Comedia"
        ],
        "synopsis": "A comienzos del siglo XX en la frontera galaico-portuguesa, un joven adinerado y el hijo de un minero cruzan sus caminos y se adentran en el bandolerismo. Juntos asaltan a recaudadores y conocen a una intrépida periodista que busca entrevistar al célebre bandido conocido como 'El Argentino'.",
        "screenings": []
    },
    {
        "id": "retratos-fantasma-2023",
        "title": "Retratos fantasma",
        "originalTitle": "Retratos Fantasmas",
        "poster": "images/retratos-fantasma.jpg",
        "director": "Kleber Mendonça Filho",
        "cast": [
            "Kleber Mendonça Filho",
            "Sonia Braga",
            "Arlindo Bezerra"
        ],
        "year": 2023,
        "duration": 93,
        "country": "Brasil",
        "genres": [
            "Documental"
        ],
        "synopsis": "Un viaje íntimo y cinematográfico por el centro de la ciudad brasileña de Recife a través del tiempo, explorando la historia, los grandes cines de barrio desaparecidos y las transformaciones urbanas y sociales mediante el archivo personal y la memoria del propio director.",
        "screenings": []
    },
    {
        "id": "cenizas-y-diamantes-1958",
        "title": "Cenizas y diamantes",
        "originalTitle": "Popiól i diament",
        "poster": "images/cenizas-y-diamantes.jpg",
        "director": "Andrzej Wajda",
        "cast": [
            "Zbigniew Cybulski",
            "Ewa Krzyżewska",
            "Adam Pawlikowski",
            "Bogumił Kobiela"
        ],
        "year": 1958,
        "duration": 98,
        "country": "Polonia",
        "genres": [
            "Drama",
            "Bélico"
        ],
        "synopsis": "En la Polonia de 1945, justo el día en que finaliza la Segunda Guerra Mundial, el caos político y el extremismo se apoderan del país. Un joven miembro de la resistencia clandestina anticomunista recibe la orden de asesinar a un funcionario del partido comunista, pero sus dudas crecen al enamorarse de una camarera en un hotel de provincias durante sus últimas horas decisivas.",
        "screenings": []
    },
    {
        "id": "el-ultimo-gran-heroe-1993",
        "title": "El último gran héroe",
        "originalTitle": "Last Action Hero",
        "poster": "images/el-ultimo-gran-heroe.jpg",
        "director": "John McTiernan",
        "cast": [
            "Arnold Schwarzenegger",
            "Austin O'Brien",
            "F. Murray Abraham"
        ],
        "year": 1993,
        "duration": 130,
        "country": "Estados Unidos",
        "genres": [
            "Acción",
            "Comedia",
            "Fantasía"
        ],
        "synopsis": "Un joven cinéfilo recibe una entrada mágica que le permite entrar en la película de acción protagonizada por su héroe, Jack Slater. Juntos deberán impedir que un peligroso villano escape al mundo real y desate el caos.",
        "screenings": []
    },
    {
        "id": "un-lugar-en-el-mundo-1992",
        "title": "Un lugar en el mundo",
        "originalTitle": "Un lugar en el mundo",
        "poster": "images/un-lugar-en-el-mundo.jpg",
        "director": "Adolfo Aristarain",
        "cast": [
            "José Sacristán",
            "Federico Luppi",
            "Leonor Benedetto",
            "Cecilia Roth"
        ],
        "year": 1992,
        "duration": 120,
        "country": "Argentina, España",
        "genres": [
            "Drama"
        ],
        "synopsis": "Un hombre regresa a un remoto y árido valle en el centro de Argentina donde pasó su infancia, evocando el tiempo en que sus padres vivían allí exiliados, dedicados a ayudar a los campesinos locales frente a las injusticias de los terratenientes y compartiendo su vida con un geólogo español.",
        "screenings": []
    },
    {
        "id": "everything-for-sale-1969",
        "title": "Everything for Sale",
        "originalTitle": "Wszystko na sprzedaż",
        "poster": "images/everything-for-sale.jpg",
        "director": "Andrzej Wajda",
        "cast": [
            "Beata Tyszkiewicz",
            "Elżbieta Czyżewska",
            "Andrzej Łapicki",
            "Daniel Olbrychski",
            "Bogumił Kobiela"
        ],
        "year": 1969,
        "duration": 98,
        "country": "Polonia",
        "genres": [
            "Drama"
        ],
        "synopsis": "Fascinante ejercicio metacinematográfico de Andrzej Wajda que rinde tributo y a la vez reflexiona sobre la figura del actor Zbigniew Cybulski. La trama arranca cuando un célebre actor no se presenta en el rodaje de una película, desencadenando una intensa búsqueda por parte del director, sus esposa y sus allegados mientras se difuminan los límites entre la ficción y la realidad.",
        "screenings": []
    },
//200
    {
        "id": "el-ultimo-verano-2016",
        "title": "El último verano",
        "originalTitle": "El último verano",
        "poster": "images/el-ultimo-verano.jpg",
        "director": "Leire Apellaniz",
        "cast": [
            "Miguel Ángel",
            "Garlós Hamparzoumian",
            "Roberto Moreno",
            "Álvaro Ogalla"
        ],
        "year": 2016,
        "duration": 93,
        "country": "España",
        "genres": [
            "Documental"
        ],
        "synopsis": "Durante el verano, Miguel Ángel recorre distintas localidades proyectando películas al aire libre en 35 milímetros. Su oficio atraviesa un momento crítico debido a la inminente e implacable sustitución del celuloide tradicional por los nuevos sistemas de proyección digital.",
        "screenings": []
    },
    {
        "id": "paisaje-despues-de-la-batalla-1970",
        "title": "Paisaje después de la batalla",
        "originalTitle": "Krajobraz po bitwie",
        "poster": "images/paisaje-despues-de-la-batalla.jpg",
        "director": "Andrzej Wajda",
        "cast": [
            "Daniel Olbrychski",
            "Stanisława Celińska",
            "Aleksander Bardini",
            "Zygmunt Malanowicz"
        ],
        "year": 1970,
        "duration": 100,
        "country": "Polonia",
        "genres": [
            "Drama",
            "Bélico",
            "Romance"
        ],
        "synopsis": "Recién finalizada la Segunda Guerra Mundial, un joven poeta polaco superviviente de un campo de concentración nazi es liberado por las tropas aliadas y trasladado a un campo de desplazados en Alemania. Allí, entre las ruinas y la incertidumbre del porvenir, intenta recuperar las ganas de vivir y su vocación artística, un proceso marcado por su intenso y complejo romance con una joven prisionera judía.",
        "screenings": []
    },
    {
        "id": "lugares-comunes-2002",
        "title": "Lugares comunes",
        "originalTitle": "Lugares comunes",
        "poster": "images/lugares-comunes.jpg",
        "director": "Adolfo Aristarain",
        "cast": [
            "Federico Luppi",
            "Mercedes Sampietro",
            "Arturo Puig"
        ],
        "year": 2002,
        "duration": 112,
        "country": "España, Argentina",
        "genres": [
            "Drama"
        ],
        "synopsis": "Fernando Robles, un profesor de literatura cercano a la jubilación, es apartado inesperadamente de la universidad. Junto a su esposa Liliana, decide afrontar los cambios vitales, la crisis económica y el traslado desde Buenos Aires hacia una nueva vida en el entorno rural de Córdoba.",
        "screenings": []
    },
    {
        "id": "my-heart-is-that-eternal-rose-1989",
        "title": "My Heart is That Eternal Rose",
        "originalTitle": "Sha shou hu die meng",
        "poster": "images/my-heart-is-that-eternal-rose.jpg",
        "director": "Patrick Tam",
        "cast": [
            "Kenny Bee",
            "Tony Leung Chiu-wai",
            "Joey Wang"
        ],
        "year": 1989,
        "duration": 90,
        "country": "Hong Kong",
        "genres": [
            "Acción",
            "Crimen",
            "Romance"
        ],
        "synopsis": "Lap, una joven que trabaja en un restaurante, se enamora de Rick, un joven vinculado al mundo del crimen. Cuando el padre de Lap, propietario del local, se ve obligado a colaborar con la policía, Rick debe huir de Hong Kong tras un peligroso enfrentamiento, marcando sus destinos por la lealtad y el peligro.",
        "screenings": []
    },
    {
        "id": "el-desencanto-1976",
        "title": "El desencanto",
        "originalTitle": "El desencanto",
        "poster": "images/el-desencanto.jpg",
        "director": "Jaime Chávarri",
        "cast": [
            "Felicidad Blanc",
            "Juan Luis Panero",
            "Leopoldo María Panero",
            "Michi Panero"
        ],
        "year": 1976,
        "duration": 107,
        "country": "España",
        "genres": [
            "Documental"
        ],
        "synopsis": "Tras la muerte del poeta Leopoldo Panero, su viuda, Felicidad Blanc, y sus tres hijos —Juan Luis, Leopoldo María y Michi— rememoran la figura del patriarca y la historia de la familia. A través de sus testimonios y confesiones afloran viejos resentimientos, profundas frustraciones y heridas nunca cerradas.",
        "screenings": []
    },
    {
        "id": "goodbye-dragon-inn-2003",
        "title": "Goodbye Dragon Inn",
        "originalTitle": "Bu san",
        "poster": "images/goodbye-dragon-inn.jpg",
        "director": "Tsai Ming-liang",
        "cast": [
            "Lee Kang-sheng",
            "Chen Shiang-chyi",
            "Kiyonobu Mitamura"
        ],
        "year": 2003,
        "duration": 82,
        "country": "Taiwán",
        "genres": [
            "Drama"
        ],
        "synopsis": "En una vieja y decadente sala de cine de Taipéi que se dispone a cerrar definitivamente sus puertas, se proyecta una última sesión de un clásico de las artes marciales. Mientras fuera cae una intensa lluvia, un puñado de solitarios espectadores y los empleados del cine deambulan por los pasillos y butacas en una melancólica despedida a una época dorada de la gran pantalla.",
        "screenings": []
    },
    {
        "id": "the-cameraman-1928",
        "title": "El cameraman",
        "originalTitle": "The Cameraman",
        "poster": "images/the-cameraman.jpg",
        "director": "Edward Sedgwick, Buster Keaton",
        "cast": [
            "Buster Keaton",
            "Marceline Day",
            "Harold Goodwin"
        ],
        "year": 1928,
        "duration": 76,
        "country": "Estados Unidos",
        "genres": [
            "Comedia",
            "Cine mudo",
            "Romance"
        ],
        "synopsis": "Un modesto fotógrafo callejero se enamora perdidamente de una joven que trabaja en un estudio cinematográfico de noticiarios. Decidido a conquistarla, compra una cámara vieja para convertirse en cámara profesional, provocando una cadena infinita de desastres cómicos y tiernas situaciones en su intento por destacar.",
        "screenings": []
    },
    {
        "id": "la-tierra-de-la-gran-promesa-1975",
        "title": "La tierra de la gran promesa",
        "originalTitle": "Ziemia obiecana",
        "poster": "images/la-tierra-de-la-gran-promesa.jpg",
        "director": "Andrzej Wajda",
        "cast": [
            "Daniel Olbrychski",
            "Wojciech Pszoniak",
            "Andrzej Seweryn"
        ],
        "year": 1975,
        "duration": 179,
        "country": "Polonia",
        "genres": [
            "Drama"
        ],
        "synopsis": "A finales del siglo XIX en la industrializada ciudad polaca de Łódź, tres jóvenes amigos de diferentes orígenes —un polaco, un alemán y un judío— se asocian con el propósito de construir una gran fábrica textil y amasar una fortuna durante el vertiginoso boom capitalista, enfrentándose a un entorno implacable marcado por la ambición, la explotación y la pérdida de valores éticos.",
        "screenings": []
    },
    {
        "id": "the-killer-1989",
        "title": "The Killer",
        "originalTitle": "Die xue shuang xiong",
        "poster": "images/the-killer.jpg",
        "director": "John Woo",
        "cast": [
            "Chow Yun-fat",
            "Danny Lee",
            "Sally Yeh",
            "Kenneth Tsang"
        ],
        "year": 1989,
        "duration": 111,
        "country": "Hong Kong",
        "genres": [
            "Acción",
            "Thriller",
            "Crimen"
        ],
        "synopsis": "Obra maestra del cine de acción de Hong Kong dirigida por John Woo. Un sicario desilusionado acepta realizar un último trabajo para poder costear una costosa operación quirúrgica que devuelva la vista a una cantante a la que hirió accidentalmente por culpa de su oficio. Mientras intenta protegerla, un inspector de policía tenaz le sigue muy de cerca, forjando ambos una extraña y compleja relación de respeto mutuo al margen de la ley.",
        "screenings": []
    },
    {
        "id": "el-hombre-de-marmol-1977",
        "title": "El hombre de mármol",
        "originalTitle": "Człowiek z marmuru",
        "poster": "images/el-hombre-de-marmol.jpg",
        "director": "Andrzej Wajda",
        "cast": [
            "Krystyna Janda",
            "Jerzy Radziwiłowicz",
            "Tadeusz Łomnicki",
            "Michał Tarkowski"
        ],
        "year": 1977,
        "duration": 164,
        "country": "Polonia",
        "genres": [
            "Drama"
        ],
        "synopsis": "En la Polonia de los años setenta, una joven estudiante de cine realiza un documental sobre Mateusz Birkut, un albañil que en la década de 1950 fue aclamado como héroe del trabajo socialista y estajanovista, pero que posteriormente cayó en desgracia y fue marginado por el régimen. A través de su investigación, destapa las contradicciones y los abusos del sistema político comunista.",
        "screenings": []
    },
//210
    {
        "id": "fallen-angels-1995",
        "title": "Fallen Angels",
        "originalTitle": "Duo luo tian shi",
        "poster": "images/fallen-angels.jpg",
        "director": "Wong Kar-wai",
        "cast": [
            "Leon Lai",
            "Michelle Reis",
            "Takeshi Kaneshiro",
            "Charlie Yeung"
        ],
        "year": 1995,
        "duration": 103,
        "country": "Hong Kong",
        "genres": [
            "Drama",
            "Crimen",
            "Romance"
        ],
        "synopsis": "Hipnótico y estilizadísimo retrato urbano de Hong Kong que entrelaza las historias de varios personajes solitarios en los márgenes de la noche: un asesino a sueldo que busca abandonar su peligrosa profesión, su misteriosa socia que organiza sus contratos desde la sombra, un joven mudo que se dedica a allanar locales ajenos por las noches y una chica desconsolada por un desamor que busca desesperadamente un contacto humano.",
        "screenings": []
    },
    {
        "id": "roma-2004",
        "title": "Roma",
        "originalTitle": "Roma",
        "poster": "images/roma.jpg",
        "director": "Adolfo Aristarain",
        "cast": [
            "Juan Diego Botto",
            "Susú Pecoraro",
            "José Sacristán"
        ],
        "year": 2004,
        "duration": 155,
        "country": "España, Argentina",
        "genres": [
            "Drama"
        ],
        "synopsis": "Joaquín Gónez, un prestigioso escritor argentino, regresa a su país para recibir un homenaje tras años de exilio. Durante el viaje rememora su infancia y juventud, marcadas por la figura de su madre, Roma, una mujer fuerte y generosa que sostuvo a la familia en tiempos difíciles.",
        "screenings": []
    },
    {
        "id": "la-vida-util-2010",
        "title": "La vida útil",
        "originalTitle": "La vida útil",
        "poster": "images/la-vida-util.jpg",
        "director": "Federico Veiroj",
        "cast": [
            "Jorge Jellinek",
            "Manuel Martínez Carril",
            "Paola Venditto"
        ],
        "year": 2010,
        "duration": 63,
        "country": "Uruguay, España",
        "genres": [
            "Comedia",
            "Drama"
        ],
        "synopsis": "Jorge, un cinéfilo empedernido que ha trabajado durante veinticinco años en la Cinemateca Uruguaya, se ve obligado a reinventar su vida cuando la institución atraviesa una profunda crisis económica y se plantea su cierre definitivo, empujándolo a descubrir el mundo exterior más allá de las paredes de la sala de proyección.",
        "screenings": []
    },
    {
        "id": "cien-ninos-esperando-un-tren-1988",
        "title": "Cien niños esperando un tren",
        "originalTitle": "Cien niños esperando un tren",
        "poster": "images/cien-ninos-esperando-un-tren.jpg",
        "director": "Ignacio Agüero",
        "cast": [
            "Alicia Vega"
        ],
        "year": 1988,
        "duration": 56,
        "country": "Chile",
        "genres": [
            "Documental"
        ],
        "synopsis": "En una población de los suburbios de Santiago de Chile durante la dictadura, la profesora Alicia Vega imparte un taller de cine los fines de semana para un centenar de niños que nunca antes habían visto una película. A través de las clases, los juegos ópticos y las proyecciones, los niños descubren un mundo nuevo de libertad, imaginación y esperanza.",
        "screenings": []
    },
    {
        "id": "la-boda-1973",
        "title": "La boda",
        "originalTitle": "Wesele",
        "poster": "images/la-boda.jpg",
        "director": "Andrzej Wajda",
        "cast": [
            "Marek Walczewski",
            "Izabella Olszewska",
            "Daniel Olbrychski",
            "Ewa Ziętek"
        ],
        "year": 1973,
        "duration": 105,
        "country": "Polonia",
        "genres": [
            "Drama"
        ],
        "synopsis": "Ambientada a principios del siglo XX, la película narra el enlace matrimonial entre un intelectual de la burguesía de Cracovia y una joven de origen campesino. A la celebración acude una heterogénea concurrencia que representa a todas las clases sociales de la Polonia de la época. Entre bailes, alcohol y discusiones, la fiesta se transforma en un profundo y fantasmagórico examen sobre la identidad nacional, la historia y los traumas políticos del país.",
        "screenings": []
    },
    {
        "id": "padre-nuestro-1985",
        "title": "Padre nuestro",
        "originalTitle": "Padre nuestro",
        "poster": "images/padre-nuestro.jpg",
        "director": "Francisco Regueiro",
        "cast": [
            "Fernando Rey",
            "Francisco Rabal",
            "Victoria Abril",
            "Emma Penella"
        ],
        "year": 1985,
        "duration": 99,
        "country": "España",
        "genres": [
            "Drama"
        ],
        "synopsis": "A un cardenal español le diagnostican una enfermedad incurable y decide abandonar Roma para regresar a España antes de morir. Su principal obsesión es dejarlo todo en orden y conseguir legitimar a su hija —que trabaja como prostituta de lujo—, para lo cual urde un insólito plan: convencer a su hermano, un ateo convencido, de que se case con ella.",
        "screenings": []
    },
    {
        "id": "comrades-almost-a-love-story-1996",
        "title": "Comrades: Almost a Love Story",
        "originalTitle": "Tian mi mi",
        "poster": "images/comrades-almost-a-love-story.jpg",
        "director": "Peter Chan",
        "cast": [
            "Maggie Cheung",
            "Leon Lai",
            "Eric Tsang"
        ],
        "year": 1996,
        "duration": 118,
        "country": "Hong Kong",
        "genres": [
            "Drama",
            "Romance"
        ],
        "synopsis": "A finales de la década de 1980, Xiaojun llega a Hong Kong desde la China continental con el objetivo de ganar suficiente dinero para casarse con su novia de toda la vida. Poco después de instalarse, conoce a Qiao, una ambiciosa joven que también intenta prosperar en la gran ciudad. La relación entre ambos evoluciona de la amistad al amor a lo largo de los años, marcada por las idas y venidas, el destino y la música de Teresa Teng.",
        "screenings": []
    },
    {
    "id": "porco-rosso",
    "title": "Porco Rosso",
    "originalTitle": "Kurenai no Buta",
    "poster": "images/porco-rosso.jpg",
    "director": "Hayao Miyazaki",
    "cast": [
        "Shûichirô Moriyama",
        "Tokiko Katô",
        "Sanshi Katsura",
        "Mahiro Tsugawa"
    ],
    "year": 1992,
    "duration": 94,
    "country": "Japón",
    "genres": [
        "Animación",
        "Aventura",
        "Fantasía",
        "Comedia"
    ],
    "synopsis": "Ambientada en Italia durante el periodo de entreguerras, la historia sigue a Marco Pagot, un piloto veterano de la Primera Guerra Mundial que ha sufrido una extraña maldición convirtiéndolo en un hombre con cabeza de cerdo. Conocido como 'Porco Rosso', trabaja como cazarrecompensas persiguiendo a los piratas aéreos en el mar Adriático mientras lidia con su pasado y con un rival estadounidense.",
    "screenings": []
    },
    {
    "id": "midsommar",
    "title": "Midsommar",
    "originalTitle": "Midsommar",
    "poster": "images/midsommar.jpg",
    "director": "Ari Aster",
    "cast": [
        "Florence Pugh",
        "Jack Reynor",
        "Will Poulter",
        "William Jackson Harper",
        "Vilhelm Blomgren"
    ],
    "year": 2019,
    "duration": 147,
    "country": "Estados Unidos, Suecia",
    "genres": [
        "Terror",
        "Drama",
        "Misterio"
    ],
    "synopsis": "Una pareja joven viaja a Suecia para visitar la ciudad natal de su amigo de la infancia y disfrutar de su festival de verano rural. Lo que comienza como unas vacaciones idílicas de verano en un remoto pueblo con tradiciones ancestrales se convierte poco a poco en una competición cada vez más violenta y extraña a manos de un culto pagano.",
    "screenings": []
    },
    {
    "id": "el-pianista-2002",
    "title": "El pianista",
    "originalTitle": "The Pianist",
    "poster": "images/el-pianista.jpg",
    "director": "Roman Polanski",
    "cast": [
        "Adrien Brody",
        "Thomas Kretschmann",
        "Frank Finlay",
        "Maureen Lipman",
        "Emilia Fox"
    ],
    "year": 2002,
    "duration": 150,
    "country": "Reino Unido, Francia, Polonia, Alemania",
    "genres": [
        "Drama",
        "Bélico",
        "Biográfico"
    ],
    "synopsis": "Władysław Szpilman, un brillante pianista polaco de origen judío, toca en la radio de Varsovia cuando estalla la Segunda Guerra Mundial. Con la invasión alemana, la vida de los judíos en la ciudad cambia drásticamente, siendo confinados en el gueto de Varsovia. Szpilman logra evitar la deportación gracias a la ayuda de algunos amigos, debiendo sobrevivir oculto entre las ruinas de la ciudad mientras busca desesperadamente comida y refugio.",
    "screenings": []
    },
//220
    {
    "id": "el-tiempo-de-montserrat-2026",
    "title": "El tiempo de Montserrat",
    "originalTitle": "El temps de Montserrat",
    "poster": "images/el-tiempo-de-montserrat.jpg",
    "director": "Carles Prats",
    "cast": [],
    "year": 2026,
    "duration": 80,
    "country": "España",
    "genres": [
        "Documental"
    ],
    "synopsis": "La vida cotidiana de los monjes del Monasterio de Montserrat cuando se celebra su Milenario. Una reflexión sobre el paso del tiempo en una comunidad benedictina regida por la Regla de San Benedicto, que muestra aquello que no está a la vista del público: cómo vive, de puertas adentro, la comunidad monástica.",
    "screenings": []
    },
    {
    "id": "eso-de-lo-que-nunca-se-habla-2026",
    "title": "Eso de lo que nunca se habla",
    "originalTitle": "Eso de lo que nunca se habla",
    "poster": "images/eso-de-lo-que-nunca-se-habla.jpg",
    "director": "Juanjo Castro",
    "cast": [],
    "year": 2026,
    "duration": 80,
    "country": "España",
    "genres": [
        "Documental"
    ],
    "synopsis": "Documental que aborda, con una mirada íntima y rigurosa, uno de los grandes tabúes de nuestra sociedad: la muerte. A través de testimonios reales, la película reflexiona sobre cuestiones como la eutanasia, el suicidio, los cuidados paliativos, el duelo y el acompañamiento al final de la vida. Lejos del sensacionalismo, el documental propone un espacio de reflexión sereno y profundamente humano, planteando preguntas esenciales sobre la dignidad, el sufrimiento y la responsabilidad colectiva ante la muerte.",
    "screenings": []
    },
    {
    "id": "queen-hungarian-rhapsody-live-in-budapest-1986",
    "title": "Queen: Hungarian Rhapsody - Live in Budapest",
    "originalTitle": "Hungarian Rhapsody: Queen Live in Budapest",
    "poster": "images/queen-hungarian-rhapsody-live-in-budapest.jpg",
    "director": "János Zsombolyai",
    "cast": [
        "Freddie Mercury",
        "Brian May",
        "Roger Taylor",
        "John Deacon"
    ],
    "year": 1986,
    "duration": 97,
    "country": "Reino Unido, Hungría",
    "genres": [
        "Documental",
        "Musical"
    ],
    "synopsis": "El 27 de julio de 1986, la banda británica de rock Queen marcó un hito al tocar por primera vez en Hungría, un país que aún se encontraba bajo una dictadura comunista tras el Telón de Acero. Hungarian Rhapsody: Queen Live in Budapest es una película del concierto que Queen ofreció en Budapest durante su última gira con Freddie Mercury, The Magic Tour, siendo una de las pocas bandas de Europa Occidental en actuar en el Bloque del Este durante la Guerra Fría.",
    "screenings": []
    },
    {
    "id": "la-llamada-2017",
    "title": "La llamada",
    "originalTitle": "La llamada",
    "poster": "images/la-llamada.jpg",
    "director": "Javier Calvo, Javier Ambrossi",
    "cast": [
        "Macarena García",
        "Anna Castillo",
        "Belén Cuesta",
        "Gracia Olayo",
        "Richard Collins-Moore"
    ],
    "year": 2017,
    "duration": 108,
    "country": "España",
    "genres": [
        "Comedia",
        "Musical",
        "Romance"
    ],
    "synopsis": "María y Susana son dos jóvenes de 17 años que pasan el verano en un campamento de verano cristiano en Segovia llamado La Brisa. Las dos adolescentes son muy amantes del electro latino, pero una noche se le aparece a María Dios en persona cantando canciones de Whitney Houston. A partir de ahí, las vidas de todos los personajes cambiarán por completo.",
    "screenings": []
    },
    {
    "id": "the-ferryman-2016",
    "title": "The Ferryman",
    "originalTitle": "Le passeur des lieux",
    "poster": "images/the-ferryman.jpg",
    "director": "Gilles Delmas",
    "cast": [
        "Damien Jalet",
        "Marina Abramović",
        "Clara Furey",
        "Aimilios Arapoglou"
    ],
    "year": 2016,
    "duration": 71,
    "country": "Francia, Japón",
    "genres": [
        "Documental",
        "Musical"
    ],
    "synopsis": "Una exploración cinematográfica y coreográfica de las raíces animistas de los rituales, la danza y la escultura. A través del recorrido de un hombre mi-cerf, mi-cazador, la película funciona como un viaje chamánico y una metáfora poética y visceral de la ascensión de una montaña en seis etapas, explorando los límites del arte, la espiritualidad y la naturaleza en localizaciones de Japón.",
    "screenings": []
    },
    {
    "id": "mares-2025",
    "title": "Mares",
    "originalTitle": "Mares",
    "poster": "images/mares.jpg",
    "director": "Ariadna Seuba Serra",
    "cast": [],
    "year": 2025,
    "duration": 74,
    "country": "España",
    "genres": [
        "Documental"
    ],
    "synopsis": "Anna (41) y Ari (32) quieren ser madres. Lo que parecía que iba a ser fácil, pronto se convierte en una dura prueba médica, física y emocional que llevará a la pareja al límite. Durante más de cuatro años, Ari filma los altibajos de un proceso lleno de ilusiones y frustraciones. Una película transgeneracional que invita a reflexionar sobre las consecuencias de retrasar la maternidad y celebra el amor, el cariño y los lazos afectivos.",
    "screenings": []
    },
    {
    "id": "duels-2024",
    "title": "DuEls",
    "originalTitle": "DuEls",
    "poster": "images/duels.jpg",
    "director": "Jonas Åkerlund",
    "cast": [],
    "year": 2024,
    "duration": 60,
    "country": "Noruega, Bélgica, Islandia",
    "genres": [
        "Documental",
        "Musical"
    ],
    "synopsis": "Un viaje visual y sonoro a través del emblemático Museo Vigeland de Oslo, concebido por los coreógrafos Damien Jalet y Erna Ómarsdóttir. La obra se construye a partir de un diálogo dinámico entre las esculturas del recinto y una serie de piezas coreográficas breves e intensas que exploran el movimiento y el espacio.",
    "screenings": []
    },
    {
    "id": "llamame-sinsorga-2025",
    "title": "Llámame Sinsorga",
    "originalTitle": "Llámame Sinsorga",
    "poster": "images/llamame-sinsorga.jpg",
    "director": "Marta Gómez, Paula Iglesias",
    "cast": [
        "Irantzu Varela",
        "Andrea Momoitio"
    ],
    "year": 2025,
    "duration": 88,
    "country": "España",
    "genres": [
        "Documental"
    ],
    "synopsis": "Irantzu Varela y Andrea Momoitio son dos transgresoras periodistas que deciden transformar un centenario atelier de vestidos de novia en el primer centro cultural feminista de la ciudad: La Sinsorga. Para ello, plantean un reto singular: realizar toda la obra de rehabilitación exclusivamente con mujeres, creando una base de datos en un sector altamente masculinizado. Cinco obreras son las encargadas de reconstruir este espacio, combinando el costumbrismo de la obra con un universo performático donde asoman sus miedos, deseos y la deconstrucción del amor romántico.",
    "screenings": []
    },
    {
    "id": "borau-y-el-cine-2025",
    "title": "Borau y el cine",
    "originalTitle": "Borau y el cine",
    "poster": "images/borau-y-el-cine.jpg",
    "director": "Germán Roda",
    "cast": [],
    "year": 2025,
    "duration": 77,
    "country": "España",
    "genres": [
        "Documental"
    ],
    "synopsis": "Un niño enamorado del cine consigue que su sueño se haga realidad, pero no es como él se lo había imaginado. Durante toda su vida intentará hacer el cine que le hubiera gustado al niño de su infancia. Un recorrido por la vida y obra de José Luis Borau, un creador único y su inmenso impacto en la cinematografía española a través de su legado y de personalidades que compartieron con él su trayectoria.",
    "screenings": []
    },
    {
    "id": "al-sur-de-ninguna-parte-2025",
    "title": "Al sur de ninguna parte",
    "originalTitle": "Al sur de ninguna parte",
    "poster": "images/al-sur-de-ninguna-parte.jpg",
    "director": "Nico Recover",
    "cast": [],
    "year": 2025,
    "duration": 75,
    "country": "España",
    "genres": [
        "Documental"
    ],
    "synopsis": "Un largometraje documental que ofrece una mirada íntima y humana a la situación de las personas refugiadas y migrantes en España, poniendo el foco en las historias personales, la superación y la búsqueda de un nuevo hogar por encima de las cifras.",
    "screenings": []
    },
//230
    {
    "id": "cecilia-bartolome-tan-lluny-tan-prop-2024",
    "title": "Cecilia Bartolomé: Tan lluny, tan prop",
    "originalTitle": "Cecilia Bartolomé: Tan lluny, tan prop",
    "poster": "images/cecilia-bartolome-tan-lluny-tan-prop.jpg",
    "director": "Giovanna Ribes",
    "cast": [
        "Cecilia Bartolomé"
    ],
    "year": 2024,
    "duration": 97,
    "country": "España",
    "genres": [
        "Documental"
    ],
    "synopsis": "La alicantina Cecilia Bartolomé es una directora de cine, guionista y productora pionera del cine español. Maltratada por la censura, mantiene, siendo octogenaria, el espíritu libre que siempre la ha caracterizado. Un viaje a través de su apasionante vida, obra y lucha que continúan tan lejos, tan cerca.",
    "screenings": []
    },
    {
    "id": "omega-wants-to-dance-2024",
    "title": "Omega Wants to Dance",
    "originalTitle": "Omega Wants to Dance",
    "poster": "images/omega-wants-to-dance.jpg",
    "director": "Ramon Tort",
    "cast": [
        "Karina Matas Piper",
        "Christian Stamm",
        "Daniel Francis-Berenson"
    ],
    "year": 2024,
    "duration": 92,
    "country": "España",
    "genres": [
        "Documental"
    ],
    "synopsis": "Un viaje en busca de la identidad individual y colectiva a través del baile, la música, el pensamiento y la espiritualidad. Combinando testimonios personales, hechos históricos, ficción y un electrizante collage audiovisual, se exploran las múltiples dimensiones del acto de bailar: diversión, catarsis, seducción, ritual y crecimiento personal.",
    "screenings": []
    },
    {
    "id": "raquel-meller-insumisa-y-divina-2025",
    "title": "Raquel Meller, insumisa y divina",
    "originalTitle": "Raquel Meller, insumisa y divina",
    "poster": "images/raquel-meller-insumisa-y-divina.jpg",
    "director": "Lidia Peralta García, Roberto S. Romero",
    "cast": [
        "Raquel Meller"
    ],
    "year": 2025,
    "duration": 78,
    "country": "España",
    "genres": [
        "Documental"
    ],
    "synopsis": "Un recorrido por la fascinante y arrolladora vida de Raquel Meller, una de las grandes estrellas de la canción y el cine mudo de principios del siglo XX, cuya fama traspasó fronteras internacionales antes de caer en el injusto olvido. El documental reivindica su figura como una mujer independiente, moderna e insumisa para su época.",
    "screenings": []
    },
    {
    "id": "natividad-zaro-en-voz-alta-2024",
    "title": "Natividad Zaro. En voz alta",
    "originalTitle": "Natividad Zaro. En voz alta",
    "poster": "images/natividad-zaro-en-voz-alta.jpg",
    "director": "Vicky Calavia",
    "cast": [
        "Natividad Zaro"
    ],
    "year": 2024,
    "duration": 74,
    "country": "España",
    "genres": [
        "Documental"
    ],
    "synopsis": "Un documental que recupera la figura y el legado de Natividad Zaro, una mujer polifacética y pionera nacida a principios del siglo XX que destacó como actriz, dramaturga, guionista, traductora y productora, además de ser estrecha colaboradora y amiga de Federico García Lorca. Su apasionante trayectoria personal y profesional supuso todo un referente de libertad y modernidad.",
    "screenings": []
    },
    {
    "id": "amilcar-2025",
    "title": "Amílcar",
    "originalTitle": "Amílcar",
    "poster": "images/amilcar.jpg",
    "director": "Miguel Eek",
    "cast": [],
    "year": 2025,
    "duration": 89,
    "country": "España",
    "genres": [
        "Documental"
    ],
    "synopsis": "Agrónomo, poeta, pensador utópico y revolucionario, Amílcar Cabral fue el gran líder del movimiento anticolonial contra Portugal que unió a Guinea-Bissau y Cabo Verde. Un ensayo documental poético que aborda, a través de archivos inéditos y escritos íntimos, la compleja y fascinante vida de una figura fundamental de la descolonización.",
    "screenings": []
    },
    {
    "id": "madrid-ext-2025",
    "title": "Madrid, Ext.",
    "originalTitle": "Madrid, Ext.",
    "poster": "images/madrid-ext.jpg",
    "director": "Juan Cavestany",
    "cast": [],
    "year": 2025,
    "duration": 93,
    "country": "España",
    "genres": [
        "Documental"
    ],
    "synopsis": "Una película sinfónica y ensayo fílmico acerca de la ciudad, el tiempo, sus flujos y sus contradicciones. Un gran archivo visual y sonoro de sus habitantes y localizaciones donde se cruzan comercio y fauna, arquitectura, mercerías y poetas, constructores y destructores de la ciudad, transitando entre la nostalgia y la ironía.",
    "screenings": []
    },
    {
    "id": "reversion-2025",
    "title": "Reversión",
    "originalTitle": "Reversión",
    "poster": "images/reversion.jpg",
    "director": "Jacob Santana",
    "cast": [
        "Jaime Lorente",
        "Manu Vega",
        "Belén Rueda",
        "Fernando Cayo",
        "Eva Llorach"
    ],
    "year": 2025,
    "duration": 97,
    "country": "España",
    "genres": [
        "Thriller",
        "Misterio"
    ],
    "synopsis": "Mario se muda a una nueva casa con sus padres y con su hermano mayor David, al cual está muy unido. Mario sufre episodios de ansiedad y falta de concentración, por lo que está tomando medicación de manera regular. Una tarde lluviosa, Mario presencia cómo secuestran a su hermano mayor. Después de 19 días de angustiosa espera, David vuelve a casa, pero no recuerda nada de su desaparición. Desde ese momento, Mario nota suficientes cambios en la personalidad y el comportamiento de su hermano mayor como para empezar a creer que la persona que ha regresado no es su verdadero hermano.",
    "screenings": []
    },
    {
        "id": "intikam-benim",
        "title": "İntikam Benim",
        "originalTitle": "İntikam Benim",
        "poster": "images/intikam-benim.jpg",
        "director": "Çetin İnanç",
        "cast": [
            "Cüneyt Arkın",
            "Emel Tümer",
            "Hüseyin Peyda",
            "Arzu Aytun",
            "Oktar Durukan",
            "Feryal Feray",
            "Nejat Gürçen"
        ],
        "year": 1983,
        "duration": 76,
        "country": "Turquía",
        "genres": [
            "Acción",
            "Aventuras"
        ],
        "synopsis": "Tras el asesinato de su hermano, el prestigioso comisario Kartal Murat cae en el alcoholismo y desaparece durante años. A su regreso, emprende una violenta venganza personal contra los criminales responsables de su tragedia.",
        "screenings": []
    },
    {
        "id": "cine-para-perdedores-full-monty",
        "title": "Full Monty",
        "originalTitle": "The Full Monty",
        "poster": "images/full-monty.jpg",
        "director": "Peter Cattaneo",
        "cast": [
            "Robert Carlyle",
            "Mark Addy",
            "Tom Wilkinson",
            "Lesley Sharp"
        ],
        "year": 1997,
        "duration": 83,
        "country": "Reino Unido",
        "genres": [
            "Comedia",
            "Drama"
        ],
        "synopsis": "En medio de la desesperación por la falta de empleo en una ciudad industrial británica, a un grupo de desempleados se le ocurre una idea a primera vista disparatada para ganar dinero: organizar un espectáculo de strip-tease.",
        "screenings": []
    },
    {
        "id": "letty-lynton",
        "title": "Letty Lynton",
        "originalTitle": "Letty Lynton",
        "poster": "images/letty-lynton.jpg",
        "director": "Clarence Brown",
        "cast": [
            "Joan Crawford",
            "Lewis Stone",
            "Nils Asther",
            "Robert Montgomery"
        ],
        "year": 1932,
        "duration": 84,
        "country": "Estados Unidos",
        "genres": [
            "Crimen",
            "Drama"
        ],
        "synopsis": "La rica y mundana Letty Lynton vuelve a Nueva York, después de abandonar a su amante Emile Renaul en Sudamérica, cuando entabla un romance a bordo de un barco con Jerry Darrow. Renaul la espera en Nueva York, pero ella lo envenena. Cuando los detectives la arrestan, Jerry prepara una coartada.",
        "screenings": []
    },
    {
        "id": "the-african-queen",
        "title": "La reina de África",
        "originalTitle": "The African Queen",
        "poster": "images/the-african-queen.jpg",
        "director": "John Huston",
        "cast": [
            "Humphrey Bogart",
            "Katharine Hepburn",
            "Robert Morley",
            "Peter Bull"
        ],
        "year": 1951,
        "duration": 105,
        "country": "Estados Unidos, Reino Unido",
        "genres": [
            "Aventura",
            "Romance",
            "Drama"
        ],
        "synopsis": "Durante la Primera Guerra Mundial, en el África Oriental alemana, una puritana misionera británica y un rudo capitán de un maltrecho barco de vapor remontan un río peligroso para intentar torpedear un cañonero enemigo.",
        "screenings": []
    },
    {
        "id": "gilda",
        "title": "Gilda",
        "originalTitle": "Gilda",
        "poster": "images/gilda.jpg",
        "director": "Charles Vidor",
        "cast": [
            "Rita Hayworth",
            "Glenn Ford",
            "George Macready",
            "Joseph Calleia"
        ],
        "year": 1946,
        "duration": 110,
        "country": "Estados Unidos",
        "genres": [
            "Drama",
            "Cine negro",
            "Romance"
        ],
        "synopsis": "En un casino de Buenos Aires, un tahúr se reencuentra inesperadamente con su antiguo amor, que ahora es la deslumbrante y esquiva esposa de su jefe.",
        "screenings": []
    },
    {
        "id": "los-paraguas-de-cherburgo",
        "title": "Los paraguas de Cherburgo",
        "originalTitle": "Les Parapluies de Cherbourg",
        "poster": "images/los-paraguas-de-cherburgo.jpg",
        "director": "Jacques Demy",
        "cast": [
            "Catherine Deneuve",
            "Nino Castelnuovo",
            "Anne Vernon",
            "Marc Michel"
        ],
        "year": 1964,
        "duration": 91,
        "country": "Francia",
        "genres": [
            "Musical",
            "Drama",
            "Romance"
        ],
        "synopsis": "Geneviève y Guy están profundamente enamorados y planean casarse, pero él es reclutado para luchar en la guerra de Argelia. La dolorosa separación y el paso del tiempo pondrán a prueba su promesa de amor eterno en este icónico melodrama musical cantado en su totalidad.",
        "screenings": []
    },
    {
        "id": "dracula-de-bram-stoker",
        "title": "Drácula, de Bram Stoker",
        "originalTitle": "Bram Stoker's Dracula",
        "poster": "images/dracula-de-bram-stoker.jpg",
        "director": "Francis Ford Coppola",
        "cast": [
            "Gary Oldman",
            "Winona Ryder",
            "Anthony Hopkins",
            "Keanu Reeves"
        ],
        "year": 1992,
        "duration": 128,
        "country": "Estados Unidos",
        "genres": [
            "Terror",
            "Romance",
            "Drama"
        ],
        "synopsis": "El conde Drácula viaja desde Transilvania hasta Londres del siglo XIX en busca de Mina Harker, una mujer idéntica a su difunta esposa, desatando el terror y la pasión a su paso.",
        "screenings": []
    },
    {
        "id": "phenomena",
        "title": "Phenomena",
        "originalTitle": "Phenomena",
        "poster": "images/phenomena.jpg",
        "director": "Dario Argento",
        "cast": [
            "Jennifer Connelly",
            "Daria Nicolodi",
            "Donald Pleasence",
            "Fiore Argento"
        ],
        "year": 1985,
        "duration": 116,
        "country": "Italia",
        "genres": [
            "Terror",
            "Misterio",
            "Thriller"
        ],
        "synopsis": "Una joven estudiante estadounidense con la capacidad telepática de comunicarse con los insectos llega a un prestigioso internado suizo, donde se ve envuelta en la investigación de una serie de espeluznantes crímenes cometidos por un misterioso asesino.",
        "screenings": []
    },
    {
        "id": "amores-perros",
        "title": "Amores perros",
        "originalTitle": "Amores perros",
        "poster": "images/amores-perros.jpg",
        "director": "Alejandro González Iñárritu",
        "cast": [
            "Emilio Echevarría",
            "Gael García Bernal",
            "Loya Goya",
            "Alvaro Guerrero"
        ],
        "year": 2000,
        "duration": 151,
        "country": "México",
        "genres": [
            "Drama",
            "Thriller"
        ],
        "synopsis": "Un trágico accidente automovilístico en la Ciudad de México entrelaza las vidas de tres personas de diferentes estratos sociales: un joven que se involucra en peleas de perros para escapar con la novia de su hermano, un modelo maduro cuya vida cambia tras el choque, y un exguerrillero convertido en asesino a sueldo.",
        "screenings": []
    },
    {
        "id": "gatos-encaramados-chats-perches",
        "title": "Gatos encaramados (Chats perchés)",
        "originalTitle": "Chats perchés",
        "poster": "images/gatos-encaramados.jpg",
        "director": "Chris Marker",
        "cast": [],
        "year": 2003,
        "duration": 59,
        "country": "Francia",
        "genres": [
            "Documental",
            "Ensayo"
        ],
        "synopsis": "Tras el 11 de septiembre, un gato amarillo dibujado comienza a aparecer en los muros de París, observando la ciudad con una enigmática sonrisa. Chris Marker emprende un viaje visual y reflexivo a través de la capital francesa, explorando el arte urbano, las protestas sociales y el estado del mundo. Coloquio posterior con los arquitectos Aritz González y David García-Asenjo.",
        "screenings": []
    },
{
        "id": "return-of-the-living-dead-part-ii",
        "title": "El regreso de los muertos vivientes 2",
        "originalTitle": "Return of the Living Dead Part II",
        "poster": "images/return-of-the-living-dead-part-ii.jpg",
        "director": "Ken Wiederhorn",
        "cast": [
            "Michael Kenworthy",
            "Thor Bishopric",
            "Jasen Wade",
            "Dana Ashbrook",
            "James Karen",
            "Thom Matthews"
        ],
        "year": 1988,
        "duration": 89,
        "country": "Estados Unidos",
        "genres": [
            "Terror",
            "Comedia",
            "Zombies"
        ],
        "synopsis": "Un barril militar tóxico que contiene un gas capaz de resucitar a los muertos cae accidentalmente cerca de un cementerio de un pequeño pueblo. Dos niños descubren el contenedor y liberan sin querer una nueva y descontrolada plaga de zombis devoradores de cerebros.",
        "screenings": []
    },
    {
        "id": "magic-1978",
        "title": "Magic",
        "originalTitle": "Magic",
        "poster": "images/magic.jpg",
        "director": "Richard Attenborough",
        "cast": [
            "Anthony Hopkins",
            "Ann-Margret",
            "Burgess Meredith",
            "Ed Lauter"
        ],
        "year": 1978,
        "duration": 107,
        "country": "Estados Unidos",
        "genres": [
            "Terror",
            "Thriller",
            "Drama"
        ],
        "synopsis": "Corky es un mago y ventrílocuo mediocre que alcanza el éxito gracias a Fats, su cínico y agresivo muñeco. Sin embargo, a medida que la fama aumenta, la mente de Corky empieza a desequilibrarse, y Fats parece cobrar vida propia, dictando sus acciones y empujándole hacia una espiral de celos y terror.",
        "screenings": []
    },
    {
        "id": "la-furia-1978",
        "title": "La Furia",
        "originalTitle": "The Fury",
        "poster": "images/la-furia.jpg",
        "director": "Brian De Palma",
        "cast": [
            "Kirk Douglas",
            "John Cassavetes",
            "Carrie Snodgress",
            "Charles Durning",
            "Amy Irving"
        ],
        "year": 1978,
        "duration": 118,
        "country": "Estados Unidos",
        "genres": [
            "Ciencia ficción",
            "Terror",
            "Thriller",
            "Sobrenatural"
        ],
        "synopsis": "Un agente gubernamental busca desesperadamente a su hijo con extraordinarios poderes psíquicos, quien ha sido secuestrado por una oscura agencia secreta interesada en explotar militarmente sus peligrosas habilidades mentales.",
        "screenings": []
    },
    {
        "id": "shocker-1989",
        "title": "Shocker",
        "originalTitle": "Shocker",
        "poster": "images/shocker.jpg",
        "director": "Wes Craven",
        "cast": [
            "Michael C. Williams",
            "Peter Berg",
            "Mitch Pileggi",
            "Cami Cooper"
        ],
        "year": 1989,
        "duration": 110,
        "country": "Estados Unidos",
        "genres": [
            "Terror",
            "Comedia negra",
            "Slasher"
        ],
        "synopsis": "Tras ser capturado y condenado a morir en la silla eléctrica, el sádico asesino en serie Horace Pinker logra hacer un pacto macabro con fuerzas oscuras. Sobrevive a la ejecución transformándose en pura energía eléctrica capaz de viajar a través de las líneas de corriente y poseer los cuerpos de otras personas, obligando a un joven jugador de fútbol americano a detenerlo.",
        "screenings": []
    },
    {
        "id": "el-cazador-1978",
        "title": "El cazador",
        "originalTitle": "The Deer Hunter",
        "poster": "images/el-cazador.jpg",
        "director": "Michael Cimino",
        "cast": [
            "Robert De Niro",
            "Christopher Walken",
            "John Cazale",
            "John Savage",
            "Meryl Streep",
            "George Dzundza"
        ],
        "year": 1978,
        "duration": 183,
        "country": "Estados Unidos, Reino Unido",
        "genres": [
            "Drama",
            "Bélico"
        ],
        "synopsis": "Un grupo de amigos de origen ruso residentes en una pequeña localidad minera de Pensilvania comparte su pasión por la caza de ciervos antes de ser alistados y enviados a combatir a la guerra de Vietnam, donde su traumática experiencia cambiará sus vidas para siempre.",
        "screenings": []
    },
    {
        "id": "el-ultimo-caballo-1950",
        "title": "El último caballo",
        "originalTitle": "El último caballo",
        "poster": "images/el-ultimo-caballo.jpg",
        "director": "Edgar Neville",
        "cast": [
            "Fernando Fernán Gómez",
            "Conchita Montes",
            "Guillermo Marín",
            "José Luis Ozores",
            "Julia Caba Alba"
        ],
        "year": 1950,
        "duration": 75,
        "country": "España",
        "genres": [
            "Comedia",
            "Costumbrismo",
            "Clásico"
        ],
        "synopsis": "Fernando decide comprar un caballo antes de licenciarse del servicio militar en Madrid e intenta por todos los medios mantenerlo y ocultarlo en la gran ciudad frente al tráfico, los coches y la incomprensión de los vecinos, en una sátira tierna y premonitoria sobre la modernización urbana.",
        "screenings": []
    },
    {
        "id": "el-lenguaje-desatado-jelinek",
        "title": "El lenguaje desatado, Jelinek",
        "originalTitle": "Jelinek – Die Sprache von der Leine lassen",
        "poster": "images/el-lenguaje-desatado.jpg",
        "director": "Claudia Müller",
        "cast": [
            "Elfriede Jelinek",
            "Sophie Rois",
            "Martin Wuttke",
            "Sandra Hüller"
        ],
        "year": 2022,
        "duration": 96,
        "country": "Austria, Alemania",
        "genres": [
            "Documental",
            "Biográfico"
        ],
        "synopsis": "Un innovador ensayo documental que rinde homenaje a la figura y la obra de la escritora austríaca Elfriede Jelinek, ganadora del Premio Nobel de Literatura. El documental explora su radical uso del lenguaje, su compromiso político y la controversia constante que ha rodeado a su literatura a través de material de archivo y lecturas de sus textos. Entrada libre con conferencia posterior de Brigitte Jirku.",
        "screenings": []
    },
    {
        "id": "la-chica-que-saltaba-a-traves-del-tiempo-2006",
        "title": "La chica que saltaba a través del tiempo",
        "originalTitle": "Toki o Kakeru Shōjo",
        "poster": "images/la-chica-que-saltaba-a-traves-del-tiempo.jpg",
        "director": "Mamoru Hosoda",
        "cast": [
            "Riisa Naka",
            "Takuya Ishida",
            "Mitsukata Itakura",
            "Ayami Kakiuchi"
        ],
        "year": 2006,
        "duration": 98,
        "country": "Japón",
        "genres": [
            "Animación",
            "Ciencia ficción",
            "Romance",
            "Drama"
        ],
        "synopsis": "Makoto Konno es una alegre estudiante de secundaria de 17 años que descubre repentinamente que tiene la habilidad de dar saltos en el tiempo. Al principio utiliza este poder para evitar pequeños contratiempos cotidianos, pero pronto comprenderá que cada alteración tiene consecuencias imprevistas en la vida de quienes la rodean.",
        "screenings": []
    },
    {
        "id": "tiziano-el-imperio-del-color",
        "title": "Tiziano. El imperio del color",
        "originalTitle": "Tiziano. L'impero del colore",
        "poster": "images/tiziano-el-imperio-del-color.jpg",
        "director": "Laura Pesce",
        "cast": [
            "Claudia Gerini"
        ],
        "year": 2022,
        "duration": 90,
        "country": "Italia",
        "genres": [
            "Documental",
            "Arte"
        ],
        "synopsis": "Un viaje visual y narrativo a través de la vida y obra de Tiziano Vecellio, maestro indiscutible del Renacimiento veneciano. La película explora su dominio sin igual del color, su fulgurante éxito comercial en la Europa de la época y su capacidad para revolucionar la pintura mediante la luz y la pincelada.",
        "screenings": []
    },
    {
        "id": "mientras-el-cuerpo-aguante-1982",
        "title": "Chicho o mientras el cuerpo aguante",
        "originalTitle": "Chicho o mientras el cuerpo aguante",
        "poster": "images/mientras-el-cuerpo-aguante.jpg",
        "director": "Fernando Trueba",
        "cast": [
            "Chicho Sánchez Ferlosio"
        ],
        "year": 1982,
        "duration": 89,
        "country": "España",
        "genres": [
            "Documental",
            "Música"
        ],
        "synopsis": "Retrato íntimo, libre y musical de Chicho Sánchez Ferlosio, un singular autor, poeta y compositor anarquista que vivía al margen de la industria comercial, cantando sus coplas, canciones populares y reflexiones sobre la vida, la política y la libertad. La película vuelve a las salas tras una restauración llevada a cabo por la ECAM, bajo la supervisión de Javier Mosqueda, a partir del negativo original en 16 mm.",
        "screenings": []
    },
    {
        "id": "scanners-ii-the-new-order",
        "title": "Scanners 2: El nuevo orden",
        "originalTitle": "Scanners II: The New Order",
        "poster": "images/scanners-ii.jpg",
        "director": "Christian Duguay",
        "cast": [
            "David Hewlett",
            "Deborah Raffin",
            "Sébastien Dhavernas",
            "Rome Paul",
            "Vlasta Vrana"
        ],
        "year": 1991,
        "duration": 104,
        "country": "Canadá",
        "genres": [
            "Ciencia ficción",
            "Terror",
            "Acción"
        ],
        "synopsis": "Un ambicioso y corrupto jefe de policía utiliza a un escáner corrupto para eliminar a sus oponentes y controlar la ciudad. Para detener sus planes, un joven estudiante de veterinaria que también posee habilidades telepáticas extraordinarias deberá enfrentarse a él en una cruenta batalla mental.",
        "screenings": []
    },
    {
        "id": "scanners-iii-the-takeover",
        "title": "Scanners 3: El desquite",
        "originalTitle": "Scanners III: The Takeover",
        "poster": "images/scanners-3.jpg",
        "director": "Christian Duguay",
        "cast": [
            "Liliana Komorowska",
            "Colin Fox",
            "Steve Parrish",
            "Ann Day-Jones",
            "Alexis Smith"
        ],
        "year": 1991,
        "duration": 95,
        "country": "Canadá",
        "genres": [
            "Ciencia ficción",
            "Terror",
            "Acción"
        ],
        "synopsis": "Una joven que posee extraordinarios poderes de escáner se somete a un tratamiento experimental con un nuevo fármaco desarrollado por su padre adoptivo. Sin embargo, los efectos secundarios alteran drásticamente su personalidad, convirtiéndola en un ser megalómano y despiadado dispuesto a utilizar su mente para controlar la industria farmacéutica y eliminar a cualquiera que se interponga en su camino.",
        "screenings": []
    },
    {
        "id": "scanners-iv-the-minds-eye",
        "title": "Scanners IV: The Mind's Eye",
        "originalTitle": "The Mind's Eye",
        "poster": "images/scanners-4.jpg",
        "director": "Joe Begos",
        "cast": [
            "Graham Skipper",
            "Lauren Ashley Carter",
            "John Speredakos",
            "Larry Fessenden",
            "Noah Segan"
        ],
        "year": 2015,
        "duration": 87,
        "country": "Estados Unidos",
        "genres": [
            "Ciencia ficción",
            "Terror",
            "Thriller"
        ],
        "synopsis": "Zack Connors y Carla Moran son dos personas que poseen extraordinarias habilidades telequinéticas y mentales conocidas como 'scanners'. Cuando un científico sin escrúpulos localiza a personas con sus mismas capacidades para secuestrarlas y extraer por la fuerza su poder, ambos se ven obligados a luchar desesperadamente por su supervivencia en una espiral de violencia explícita y estallidos psíquicos.",
        "screenings": []
    },
    {
        "id": "el-regreso-de-los-muertos-vivientes-1985",
        "title": "El regreso de los muertos vivientes",
        "originalTitle": "The Return of the Living Dead",
        "poster": "images/el-regreso-de-los-muertos-vivientes.jpg",
        "director": "Dan O'Bannon",
        "cast": [
            "Clu Gulager",
            "James Karen",
            "Thom Matthews",
            "Don Calfa",
            "Linnea Quigley"
        ],
        "year": 1985,
        "duration": 91,
        "country": "Estados Unidos",
        "genres": [
            "Terror",
            "Comedia",
            "Zombies"
        ],
        "synopsis": "Dos empleados de un almacén de suministros médicos abren accidentalmente un contenedor militar secreto que libera un gas tóxico capaz de resucitar a los muertos. El gas no solo devuelve la vida a los cadáveres de la morgue cercana, sino que desata una plaga zombi incontrolable sobre la ciudad mientras un grupo de punks intenta sobrevivir a la noche.",
        "screenings": []
    },
    {
        "id": "que-vienen-los-perros-2025",
        "title": "Que vienen los perros",
        "originalTitle": "Que vienen los perros",
        "poster": "images/que-vienen-los-perros.jpg",
        "director": "Iván Sánchez Alonso, David Tembleque",
        "cast": [
            "Olivia Baglivi",
            "Catalina Sopelana",
            "Joaquín López-Bailo",
            "Carmen Mayordomo",
            "Mabel Del Pozo"
        ],
        "year": 2025,
        "duration": 90,
        "country": "España",
        "genres": [
            "Drama",
            "Thriller"
        ],
        "synopsis": "Un acontecimiento fortuito y violento despierta en la protagonista recuerdos hasta ahora ocultos en su memoria. Al huir y volver a su origen, descubrirá que su madre, que la abandonó en el momento más difícil, es la única que puede ayudarla a salir del laberinto en el que se ha metido.",
        "screenings": []
    },
    {
        "id": "cabeza-borradora-1977",
        "title": "Cabeza borradora",
        "originalTitle": "Eraserhead",
        "poster": "images/cabeza-borradora.jpg",
        "director": "David Lynch",
        "cast": [
            "Jack Nance",
            "Charlotte Stewart",
            "Allen Joseph",
            "Jeanne Bates",
            "Judith Anna Roberts"
        ],
        "year": 1977,
        "duration": 89,
        "country": "Estados Unidos",
        "genres": [
            "Terror",
            "Surrealismo",
            "Experimental",
            "Ciencia ficción"
        ],
        "synopsis": "Henry Spencer es un joven empleado que vive en un sombrío y lúgubre entorno industrial. Un día descubre que su antigua novia ha dado a luz a un mutante deforme que parece un extraño reptil recién nacido. Atrapado en una pesadilla de ansiedad, culpa y extrañas visiones domésticas, Henry deberá afrontar su angustiosa paternidad.",
        "screenings": []
    },
    {
        "id": "ring-zero-birthday-2000",
        "title": "Ring Zero: Birthday",
        "originalTitle": "Ringu 0: Bāsudei",
        "poster": "images/ring-zero-birthday.jpg",
        "director": "Norio Tsuruta",
        "cast": [
            "Yukie Nakama",
            "Seiichi Tanabe",
            "Kumiko Asô",
            "Yoshiko Tanaka",
            "Takeshi Wakamatsu"
        ],
        "year": 2000,
        "duration": 99,
        "country": "Japón",
        "genres": [
            "Terror",
            "Sobrenatural"
        ],
        "synopsis": "Años antes de desatar la maldición de la cinta de video, Sadako Yamamura es una joven y tímida estudiante universitaria que se une a una compañía de teatro experimental para intentar llevar una vida normal. Sin embargo, su presencia empieza a desatar extraños fenómenos y muertes inexplicables a su alrededor, mientras un joven redactor de prensa comienza a investigar su perturbador pasado.",
        "screenings": []
    },
    {
        "id": "el-resplandor-1980",
        "title": "El resplandor",
        "originalTitle": "The Shining",
        "poster": "images/el-resplandor.jpg",
        "director": "Stanley Kubrick",
        "cast": [
            "Jack Nicholson",
            "Shelley Duvall",
            "Danny Lloyd",
            "Scatman Crothers",
            "Barry Nelson"
        ],
        "year": 1980,
        "duration": 142,
        "country": "Reino Unido, Estados Unidos",
        "genres": [
            "Terror",
            "Psicológico",
            "Clásico"
        ],
        "synopsis": "Jack Torrance acepta un empleo como cuidador de invierno en el aislado Hotel Overlook, en Colorado, con la esperanza de superar su bloqueo mental y escribir una novela. Se traslada allí junto a su mujer y su hijo pequeño, Danny, quien posee unas facultades extrasensoriales llamadas 'resplandor'. A medida que la nieve los aísla por completo del exterior, la maligna presencia del hotel se apodera poco a poco de la mente de Jack, arrastrándolo a una espiral de locura y violencia homicida.",
        "screenings": []
    },
    {
        "id": "rufufu-1958",
        "title": "Rufufú",
        "originalTitle": "I soliti ignoti",
        "poster": "images/rufufu.jpg",
        "director": "Mario Monicelli",
        "cast": [
            "Vittorio Gassman",
            "Marcello Mastroianni",
            "Totò",
            "Renato Salvatori",
            "Claudia Cardinale",
            "Memmo Carotenuto"
        ],
        "year": 1958,
        "duration": 106,
        "country": "Italia",
        "genres": [
            "Comedia",
            "Clásico",
            "Crimen"
        ],
        "synopsis": "Un variopinto grupo de delincuentes de poca monta, tan ineptos como entrañables, planea minuciosamente dar un gran golpe en una casa de empeños de Roma. Sin embargo, su absoluta falta de profesionalidad y sus innumerables desastres cotidianos convierten la preparación del robo en una comedia de enredos inolvidable.",
        "screenings": []
    },
    {
        "id": "funcion-de-noche-1981",
        "title": "Función de noche",
        "originalTitle": "Función de noche",
        "poster": "images/funcion-de-noche.jpg",
        "director": "Josefina Molina",
        "cast": [
            "Lola Herrera",
            "Daniel Dicenta"
        ],
        "year": 1981,
        "duration": 90,
        "country": "España",
        "genres": [
            "Documental",
            "Drama",
            "Metacine"
        ],
        "synopsis": "Durante la representación teatral de 'Cinco horas con Mario', la actriz Lola Herrera y su expareja, el también actor Daniel Dicenta, discuten y exponen públicamente sus verdaderos conflictos conyugales, su separación y las huellas del pasado. Josefina Molina dirige este ejercicio pionero y catártico que borra los límites entre la ficción y la dolorosa realidad íntima.",
        "screenings": [
            {
                "cinema": "Cine Doré",
                "date": "2026-12-15",
                "time": "17:30",
                "version": "Sesión en colaboración con RTVE, con presencia de la actriz protagonista Lola Herrera y de la presentadora Elena Sánchez."
            },
            {
                "cinema": "Cine Doré",
                "date": "2026-12-30",
                "time": "19:00",
                "version": "Sesión en colaboración con RTVE, con presencia de la actriz protagonista Lola Herrera y de la presentadora Elena Sánchez."
            }
        ]
    },
    {
        "id": "esquilache-1989",
        "title": "Esquilache",
        "originalTitle": "Esquilache",
        "poster": "images/esquilache.jpg",
        "director": "Josefina Molina",
        "cast": [
            "Fernando Fernán Gómez",
            "Concha Velasco",
            "José Luis López Vázquez",
            "Adolfo Marsillach",
            "Ángela Molina",
            "Fernando Guillén"
        ],
        "year": 1989,
        "duration": 105,
        "country": "España",
        "genres": [
            "Drama",
            "Histórico"
        ],
        "synopsis": "Madrid, primavera de 1766. Leopoldo de Gregorio, marqués de Esquilache y ministro reformista de Carlos III, intenta modernizar las costumbres de la España de la época mediante un decreto sobre la indumentaria masculina que desata el descontento popular, los motines callejeros y las intrigas palaciegas de una corte hostil.",
        "screenings": []
    },
    {
        "id": "vera-un-cuento-cruel-1973",
        "title": "Vera, un cuento cruel",
        "originalTitle": "Vera, un cuento cruel",
        "poster": "images/vera-un-cuento-cruel.jpg",
        "director": "Josefina Molina",
        "cast": [
            "Alfredo Alcón",
            "Lucia Bosé",
            "María Rosa Salgado",
            "Manuel Collado"
        ],
        "year": 1973,
        "duration": 95,
        "country": "España",
        "genres": [
            "Drama",
            "Fantástico",
            "Romance"
        ],
        "synopsis": "Tras la trágica muerte de su amada esposa Vera, un hombre aristócrata se refugia en una melancolía obsesiva y solitaria. Su vida da un giro extraño cuando comienza a percibir que el espíritu de Vera sigue presente de algún modo en su mansión, desafiando las fronteras entre la vida y la muerte en una atmósfera de turbador romanticismo.",
        "screenings": []
    },
    {
        "id": "la-lola-se-va-a-los-puertos-1993",
        "title": "La Lola se va a los puertos",
        "originalTitle": "La Lola se va a los puertos",
        "poster": "images/la-lola-se-va-a-los-puertos.jpg",
        "director": "Josefina Molina",
        "cast": [
            "Rocío Jurado",
            "Francisco Rabal",
            "José Sancho",
            "Jesús Ruyman",
            "Consuelo Trujillo"
        ],
        "year": 1993,
        "duration": 110,
        "country": "España",
        "genres": [
            "Musical",
            "Drama",
            "Cine español"
        ],
        "synopsis": "Lola Fuentes es una artista de bandera, una mujer libre, indomable y de gran talento que arrastra pasiones y despierta envidias por los puertos andaluces a finales del siglo XIX. Su arte con la copla y el cante jondo cautiva a hombres de distinta condición, desencadenando un torbellino de amores imposibles, orgullo y rivalidades en el corazón de la Andalucía flamenca.",
        "screenings": []
    },
    {
        "id": "etterna-2022",
        "title": "Eterna",
        "originalTitle": "Eterna",
        "poster": "images/etterna.jpg",
        "director": "Juanma Sayalonga, David Saiz",
        "cast": [
            "Ana Isabel García Llorente (Gata Cattana)",
            "Frank T",
            "Sara Socas",
            "El Chojin",
            "Nia Correia"
        ],
        "year": 2022,
        "duration": 94,
        "country": "España",
        "genres": [
            "Documental",
            "Musical",
            "Biografía"
        ],
        "synopsis": "Un retrato íntimo y profundo de Ana Isabel García Llorente, conocida artísticamente como Gata Cattana, la prematuramente fallecida rapera, poeta, feminista y politóloga andaluza. A través de testimonios de familiares, amigos y compañeros de profesión, el documental recorre su legado artístico y humano, mostrando cómo su voz adelantada a su tiempo se convirtió en un auténtico icono de la cultura underground y el activismo poético.",
        "screenings": []
    },
    {
        "id": "la-ciudad-del-arco-iris-2025",
        "title": "La ciudad del arco iris",
        "originalTitle": "La ciudad del arco iris",
        "poster": "images/la-ciudad-del-arco-iris.jpg",
        "director": "Gervasio Iglesias",
        "cast": [],
        "year": 2025,
        "duration": 92,
        "country": "España",
        "genres": [
            "Documental"
        ],
        "synopsis": "Un emotivo y reflexivo recorrido documental que explora los espacios de convivencia, las luchas sociales y la evolución de la memoria colectiva a través de una mirada profundamente humana a los márgenes y las identidades que construyen nuestra sociedad.",
        "screenings": []
    },
    {
        "id": "ruibal-por-libre-2022",
        "title": "Ruibal, por libre",
        "originalTitle": "Ruibal, por libre",
        "poster": "images/ruibal-por-libre.jpg",
        "director": "César Martínez Herrada",
        "cast": [
            "Javier Ruibal",
            "Lucía Ruibal",
            "Javier Krahe",
            "Pablo Guerrero",
            "Kiko Veneno"
        ],
        "year": 2022,
        "duration": 95,
        "country": "España",
        "genres": [
            "Documental",
            "Musical",
            "Biografía"
        ],
        "synopsis": "Un recorrido íntimo y luminoso por la vida y la obra del cantautor gaditano Javier Ruibal. A través de sus canciones, conversaciones íntimas y las intervenciones de compañeros de profesión y familiares, el documental retrata a un artista independiente, creador de un universo musical único que fusiona el flamenco, el jazz, la copla y los ritmos de id a y vuelta con una poesía de altísimo vuelo.",
        "screenings": []
    },
    {
        "id": "el-chico-1921-en-directo",
        "title": "El chico",
        "originalTitle": "The Kid",
        "poster": "images/el-chico.jpg",
        "director": "Charles Chaplin",
        "cast": [
            "Charles Chaplin",
            "Jackie Coogan",
            "Edna Purviance",
            "Carl Miller"
        ],
        "year": 1921,
        "duration": 68,
        "country": "Estados Unidos",
        "genres": [
            "Comedia",
            "Drama",
            "Cine mudo",
            "Clásico"
        ],
        "synopsis": "Un bondadoso cristalero vagabundo adopta a un bebé abandonado por su madre en un coche de lujo. Cinco años después, el niño se ha convertido en su entrañable cómplice en pequeñas pillerías para sobrevivir en los suburbios, hasta que un giro inesperado amenaza con separarlos.",
        "screenings": []
    },
    {
        "id": "poder-malefico-1974",
        "title": "Poder maléfico",
        "originalTitle": "Chi sei?",
        "poster": "images/poder-malefico.jpg",
        "director": "Ovidio G. Assonitis",
        "cast": [
            "Juliet Mills",
            "Richard Johnson",
            "Gabriele Lavia",
            "Barbora Boušková",
            "David Colin Jr."
        ],
        "year": 1974,
        "duration": 108,
        "country": "Italia, Estados Unidos",
        "genres": [
            "Terror",
            "Sobrenatural",
            "Posesión"
        ],
        "synopsis": "Jessica Barrett, una mujer casada que espera su tercer hijo, comienza a sufrir extraños cambios de personalidad, visiones aterradoras y fenómenos de levitación. Un misterioso hombre vinculado a su pasado parece conocer el oscuro motivo por el cual una presencia demoníaca se ha propuesto poseerla a ella y a su futuro hijo.",
        "screenings": []
    },
    {
        "id": "patrick-vive-todavia-1980",
        "title": "Patrick vive todavía",
        "originalTitle": "Patrick vive ancora",
        "poster": "images/patrick-vive-todavia.jpg",
        "director": "Mario Landi",
        "cast": [
            "Gianni Dei",
            "Mariangela Giordano",
            "Carmen Russo",
            "Imelde Marani",
            "Péter Hadházi"
        ],
        "year": 1980,
        "duration": 92,
        "country": "Italia",
        "genres": [
            "Terror",
            "Giallo",
            "Sobrenatural",
            "Culto"
        ],
        "synopsis": "Años después de los extraños sucesos provocados por Patrick, un paciente en estado de coma que posee aterradores poderes mentales y telequinéticos, una misteriosa clínica privada acoge a un nuevo caso sospechoso. Pronto, una serie de muertes violentas y sádicas comienzan a sucederse entre el personal y los pacientes, demostrando que la mente de Patrick sigue muy activa y sedienta de venganza.",
        "screenings": []
    },
    {
        "id": "la-iniciacion-de-sarah-1978",
        "title": "La iniciación de Sarah",
        "originalTitle": "The Initiation of Sarah",
        "poster": "images/la-iniciacion-de-sarah.jpg",
        "director": "Robert Day",
        "cast": [
            "Kay Lenz",
            "Shelley Winters",
            "Tony Bill",
            "Morgan Fairchild",
            "Robert Hays"
        ],
        "year": 1978,
        "duration": 100,
        "country": "Estados Unidos",
        "genres": [
            "Terror",
            "Sobrenatural",
            "Culto"
        ],
        "synopsis": "Sarah Goodwin es una joven tímida y retraída con una poderosa e incontrolable habilidad telequinética que ingresa en la universidad junto a su hermana gemela. Mientras su hermana es aceptada en la hermandad más popular y snob del campus, Sarah es acogida por una misteriosa decana (Shelley Winters) en una hermandad marginada, desencadenando una espiral de venganza sobrenatural durante la fiesta de graduación.",
        "screenings": []
    },
    {
        "id": "patrick-1978",
        "title": "Patrick",
        "originalTitle": "Patrick",
        "poster": "images/patrick.jpg",
        "director": "Richard Franklin",
        "cast": [
            "Susan Penhaligon",
            "Robert Helpmann",
            "Rod Mullinar",
            "Bruce Barry",
            "Candy Raymond"
        ],
        "year": 1978,
        "duration": 96,
        "country": "Australia",
        "genres": [
            "Terror",
            "Suspense",
            "Sobrenatural",
            "Culto"
        ],
        "synopsis": "Patrick es un paciente en estado de coma profundo tras matar a su madre y al amante de esta. Ingresado en una clínica privada aislada dirigida por un médico de métodos cuestionables, una joven enfermera comienza a notar que Patrick es capaz de comunicarse mediante la mente y desatar una poderosa y letal energía telequinética contra todo aquel que se acerque a ella.",
        "screenings": []
    },
    {
        "id": "adulto-2024",
        "title": "Adulto",
        "originalTitle": "Adulto",
        "poster": "images/adulto.jpg",
        "director": "Mariano González",
        "cast": [
            "Alfonso Gonzalez Lesca",
            "Juan Minujín",
            "Sofía Gala Castiglione",
            "Valeria Lois",
            "Camila Peralta"
        ],
        "year": 2024,
        "duration": 79,
        "country": "Argentina",
        "genres": [
            "Drama"
        ],
        "synopsis": "Antonio, de catorce años, vive junto a su padre en una situación de inestabilidad económica y habitacional en Buenos Aires. Cuando son desalojados de su hogar, Antonio debe afrontar un presente lleno de incertidumbres y sortear duras pruebas de la vida adulta prematura, descubriendo por el camino verdades ocultas que cambiarán su perspectiva de la relación con su padre.",
        "screenings": []
    },
    {
        "id": "velazquez-el-poder-y-el-arte-2024",
        "title": "Velázquez, el Poder y el Arte",
        "originalTitle": "Velázquez, el Poder y el Arte",
        "poster": "images/velazquez-el-poder-y-el-arte.jpg",
        "director": "José Manuel Gómez Vidal",
        "cast": [
            "José Manuel Gómez Vidal"
        ],
        "year": 2024,
        "duration": 78,
        "country": "España",
        "genres": [
            "Documental",
            "Arte",
            "Biografía"
        ],
        "synopsis": "Un viaje visual e histórico al corazón de la España del Siglo de Oro para examinar la figura de Diego Velázquez. El documental analiza no solo su técnica revolucionaria y su modernidad pictórica anticipada a su tiempo, sino también su compleja posición como cortesano y pintor de cámara al servicio del rey Felipe IV, donde el arte y el poder se entrelazaban peligrosamente.",
        "screenings": []
    },
    {
        "id": "memento-2000",
        "title": "Memento",
        "originalTitle": "Memento",
        "poster": "images/memento.jpg",
        "director": "Christopher Nolan",
        "cast": [
            "Guy Pearce",
            "Carrie-Anne Moss",
            "Joe Pantoliano",
            "Mark Boone Junior",
            "Jorja Fox"
        ],
        "year": 2000,
        "duration": 113,
        "country": "Estados Unidos",
        "genres": [
            "Thriller",
            "Suspense",
            "Psicológico",
            "Culto"
        ],
        "synopsis": "Leonard Shelby es un hombre que sufre de amnesia anterógrada tras un brutal ataque en el que su esposa fue asesinada; desde entonces, es incapaz de almacenar nuevos recuerdos y su memoria se reinicia cada pocos minutos. Para poder investigar el asesinato y vengar a su mujer, Leonard se vale de notas escritas, fotografías polaroid y tatuajes grabados en su propio cuerpo, en una historia narrada de forma inversa que desafía por completo al espectador.",
        "screenings": []
    },
    {
        "id": "pepita-la-pistolera-2026",
        "title": "Pepita, la pistolera",
        "originalTitle": "Pepita, la pistolera",
        "poster": "images/pepita-la-pistolera-2026.jpg",
        "director": "Lucía Puenzo",
        "cast": [
            "Luisana Lopilato",
            "Claudio Tolcachir",
            "Alberto Ajaka",
            "Charo López",
            "Marcelo Subiotto",
            "Camila Peralta"
        ],
        "year": 2026,
        "duration": 106,
        "country": "Argentina",
        "genres": [
            "Drama",
            "Crimen",
            "Suspenso",
            "Acción"
        ],
        "synopsis": "Ambientada en Mar del Plata en 1985, la trama narra el vertiginoso ascenso y la compleja vida de Margarita Di Tullio (conocida como 'Pepita, la pistolera'), una trabajadora sexual embarazada que se abre paso en los oscuros y violentos bajos fondos del hampa argentino tras un suceso que cambiará su destino para siempre.",
        "screenings": []
    },
    {
        "id": "glass-bottom-ferry-2025",
        "title": "Glass Bottom Ferry. Sobre fronteras y utopías sumergidas",
        "originalTitle": "Glass Bottom Ferry. Sobre fronteras y utopías sumergidas",
        "poster": "images/glass-bottom-ferry.jpg",
        "director": "Chus Domínguez",
        "cast": [],
        "year": 2025,
        "duration": 85,
        "country": "España",
        "genres": [
            "Documental",
            "Ensayo"
        ],
        "synopsis": "Un ensayo documental de Chus Domínguez que explora los conceptos de frontera, paisaje y memoria sumergida a través de un trayecto que transita entre lo real y lo utópico, cuestionando las divisiones territoriales y humanas a lo largo de cauces y riberas.",
        "screenings": []
    },
{
        "id": "redondo-1986",
        "title": "Redondo",
        "originalTitle": "Redondo",
        "poster": "images/redondo.jpg",
        "director": "Raúl Busteros",
        "cast": [
            "Diana Bracho",
            "Alfredo Sevilla",
            "Fernando Balzaretti",
            "Marcial Alejandro",
            "Alfonso Arau"
        ],
        "year": 1986,
        "duration": 90,
        "country": "México",
        "genres": [
            "Drama",
            "Cine social"
        ],
        "synopsis": "Un literato se encierra en una casa solitaria para escribir una novela acerca de la vida religiosa durante la colonia. El hombre es interrumpido, primero por su hijo, activista político, y después por su mujer. Su obra narra las dificultades que tienen unas monjas con el señor obispo; el autor se involucra tanto en su texto que llega a vivir un romance con una de las protagonistas de la novela. Todo lo anterior forma parte, a su vez, de una película que filma.",
        "screenings": []
    },
    {
        "id": "en-el-balcon-vacio-1962",
        "title": "En el balcón vacío",
        "originalTitle": "En el balcón vacío",
        "poster": "images/en-el-balcon-vacio.jpg",
        "director": "Jomí García Ascot",
        "cast": [
            "María Luisa Elío",
            "Paquita García Ascot",
            "Emilio García Gómez",
            "Jomí García Ascot"
        ],
        "year": 1962,
        "duration": 70,
        "country": "México",
        "genres": [
            "Drama",
            "Cine experimental",
            "Memoria Histórica"
        ],
        "synopsis": "La Guerra Civil española vista a través de los ojos de una niña: Gabriela, quien ya adulta y exiliada en México, recuerda los acontecimientos que la marcaron profundamente durante aquella etapa de ruptura y pérdida. Versión restaurada en 2K en Elías Querejeta Zine Eskola (2025) en colaboración con Filmoteca UNAM y TV UNAM.",
        "screenings": []
    },
    {
        "id": "the-wisdom-of-wonder-eugenia-balcells-2024",
        "title": "The Wisdom of Wonder, Eugènia Balcells Once and Again",
        "originalTitle": "The Wisdom of Wonder, Eugènia Balcells Once and Again",
        "poster": "images/the-wisdom-of-wonder.jpg",
        "director": "Luis Felipe Ruiz",
        "cast": [
            "Eugènia Balcells",
            "Luis Felipe Ruiz"
        ],
        "year": 2024,
        "duration": 95,
        "country": "España",
        "genres": [
            "Documental",
            "Arte",
            "Biografía"
        ],
        "synopsis": "A través de una mirada sofisticada y llena de asombro, Eugènia Balcells, la célebre videoartista española, comparte su secreto mejor guardado: la curva de la vida. Presentación a cargo del director, Luis Felipe Ruiz. Selección oficial en el Festival Dart 2024 y el Festival de Málaga 2025.",
        "screenings": []
    },
    {
        "id": "of-mud-and-blood-2024",
        "title": "Of Mud and Blood",
        "originalTitle": "Of Mud and Blood",
        "poster": "images/of-mud-and-blood.jpg",
        "director": "Jean-Gabriel Leynaud",
        "cast": [],
        "year": 2024,
        "duration": 90,
        "country": "Francia, Alemania, República Democrática del Congo",
        "genres": [
            "Documental",
            "Cine social",
            "Investigación"
        ],
        "synopsis": "En las montañas del Congo, Numbi parece estar lejos de nuestro mundo, pero guarda bajo tierra uno de los minerales que lo mantienen conectado. Allí, hombres y mujeres extraen coltán a mano, atrapados entre la precariedad, los intereses económicos y un conflicto que se alimenta de esa riqueza. La película se sumerge en su vida cotidiana para revelar el reverso de nuestra comodidad digital y plantearnos una pregunta incómoda: ¿qué parte de este sistema nos corresponde cuando encendemos cada día nuestros dispositivos?",
        "screenings": []
    },
    {
        "id": "silver-2025",
        "title": "Silver",
        "originalTitle": "Silver",
        "poster": "images/silver.jpg",
        "director": "Natalia Koniarz",
        "cast": [],
        "year": 2025,
        "duration": 69,
        "country": "Polonia, Noruega, Finlandia",
        "genres": [
            "Documental",
            "Cine social"
        ],
        "synopsis": "A casi 5.000 metros de altura, la vida en Cerro Rico gira alrededor de una mina que da sustento y, al mismo tiempo, amenaza a quienes dependen de ella. A través de la mirada de Juvi, un niño de doce años, la película se acerca con enorme intimidad a una comunidad marcada por el trabajo extremo, la espiritualidad y una herencia extractiva que atraviesa generaciones, enfrentándonos al coste humano de un modelo que sigue midiendo la riqueza por todo aquello que somos capaces de extraer de la tierra.",
        "screenings": []
    },
    {
        "id": "los-suenos-que-compartimos-2025",
        "title": "Los sueños que compartimos",
        "originalTitle": "Los sueños que compartimos",
        "poster": "images/los-suenos-que-compartimos.jpg",
        "director": "Valentina Leduc",
        "cast": [],
        "year": 2025,
        "duration": 102,
        "country": "México",
        "genres": [
            "Documental",
            "Cine social",
            "Ecología"
        ],
        "synopsis": "¿Qué tendría que ocurrir para que en 2050 hubiéramos conseguido frenar el deterioro del planeta? Desde ese futuro posible, la película mira hacia las luchas que ya están transformando el presente. A partir del viaje transatlántico de comunidades mayas zapatistas, conecta resistencias de México, España y Alemania que defienden sus territorios frente a la destrucción industrial, en un relato colectivo sobre organización, solidaridad y cuidado de la vida.",
        "screenings": []
    },
    {
        "id": "super-nature-2025",
        "title": "Super Nature",
        "originalTitle": "Super Nature",
        "poster": "images/super-nature.jpg",
        "director": "Ed Sayers",
        "cast": [],
        "year": 2025,
        "duration": 82,
        "country": "Reino Unido",
        "genres": [
            "Documental",
            "Cine experimental",
            "Naturaleza"
        ],
        "synopsis": "Filmado íntegramente en Super 8 por colaboradores de 25 países, Super Nature compone una carta de amor al planeta que celebra nuestra conexión con la naturaleza y nos invita a mirar de nuevo todo aquello que podemos perder. Una comunidad global captura momentos íntimos de la naturaleza con cámaras compartidas, entretejiendo sus observaciones personales en un impresionante tapiz visual.",
        "screenings": []
    },
    {
        "id": "power-station-2025",
        "title": "Power Station",
        "originalTitle": "Power Station",
        "poster": "images/power-station.jpg",
        "director": "Hilary Powell, Dan Edelstyn",
        "cast": [],
        "year": 2025,
        "duration": 90,
        "country": "Reino Unido",
        "genres": [
            "Documental",
            "Cine social",
            "Ecología"
        ],
        "synopsis": "¿Puede una calle cualquiera convertirse en el inicio de una revolución energética? En Walthamstow, dos artistas convencen a sus vecinos para transformar sus tejados en una central solar comunitaria. Entre obstáculos, campañas disparatadas, humor y mucha perseverancia, la película convierte la transición energética en una aventura colectiva, cercana y contagiosa, mostrando el poder de la acción local.",
        "screenings": []
    },
    {
        "id": "a-life-illuminated-2025",
        "title": "A Life Illuminated",
        "originalTitle": "A Life Illuminated",
        "poster": "images/a-life-illuminated.jpg",
        "director": "Tasha Van Zandt",
        "cast": [
            "Edie Widder"
        ],
        "year": 2025,
        "duration": 90,
        "country": "Estados Unidos",
        "genres": [
            "Documental",
            "Naturaleza",
            "Ciencia"
        ],
        "synopsis": "A Life Illuminated nos acerca a la figura de la pionera bióloga marina Edie Widder y a una vida dedicada a explorar aquello que el océano todavía oculta. Sus investigaciones sobre la bioluminiscencia y las profundidades marinas revelan un mundo tan extraordinario como vulnerable. A través de la ciencia, el asombro y unas imágenes excepcionales, la película nos invita a comprender mejor estos ecosistemas y a reconocer que proteger lo desconocido también forma parte de proteger el futuro del planeta.",
        "screenings": []
    },
    {
        "id": "la-mujer-sin-cabeza-2008",
        "title": "La mujer sin cabeza",
        "originalTitle": "La mujer sin cabeza",
        "poster": "images/la-mujer-sin-cabeza.jpg",
        "director": "Lucrecia Martel",
        "cast": [
            "María Onetto",
            "Claudia Cantero",
            "Inés Efron",
            "César Bordón",
            "Daniel Valenzuela"
        ],
        "year": 2008,
        "duration": 87,
        "country": "Argentina, España, Francia, Italia",
        "genres": [
            "Drama",
            "Thriller psicológico",
            "Cine de autor"
        ],
        "synopsis": "Vero, una mujer burguesa de provincia, sufre un despiste al volante y atropella algo (o a alguien) en una carretera solitaria. A partir de ese momento, un extraño estado de aturdimiento, alienación y mutismo se apodera de ella, mientras su entorno familiar intenta protegerla y disimular un posible crimen.",
        "screenings": []
    },
    {
        "id": "la-endemoniada-1975",
        "title": "La endemoniada",
        "originalTitle": "La endemoniada",
        "poster": "images/la-endemoniada.jpg",
        "director": "Amando de Ossorio",
        "cast": [
            "Marián Salgado",
            "Julián Mateos",
            "Fernando Sancho",
            "Lone Fleming",
            "Ángel del Pozo",
            "Kali Hansa",
            "Daniel Martín"
        ],
        "year": 1975,
        "duration": 88,
        "country": "España",
        "genres": [
            "Terror",
            "Sobrenatural",
            "Culto"
        ],
        "synopsis": "Una anciana gitana es detenida por la policía por su supuesta relación con el secuestro de un recién nacido y la desaparición de objetos sagrados. Durante el interrogatorio, la mujer se suicida arrojándose por la ventana tras encomendarse al diablo. Como venganza, su espíritu toma el cuerpo de la hija del comisionado de la zona. Presentación a cargo de Alberto Sedano, comisario del ciclo.",
        "screenings": []
    },
{
        "id": "invasion-travesti-2000",
        "title": "Invasión Travesti",
        "originalTitle": "Invasión Travesti",
        "poster": "images/invasion-travesti.jpg",
        "director": "Jero de los Santos",
        "cast": [
            "Dámaso Conde",
            "Oren Moreno",
            "Jordi Minguella",
            "Justo Ruiz",
            "Anabela Mira",
            "Beatriz Cotobal",
            "Antonio Caja",
            "Maria José Leal"
        ],
        "year": 2000,
        "duration": 57,
        "country": "España",
        "genres": [
            "Ciencia ficción",
            "Comedia",
            "Culto",
            "Underground"
        ],
        "synopsis": "Las hordas travestis han invadido el planeta. Laura Crawford, un híbrido letal formado con lo peor del hombre y la mujer, ha conducido a la humanidad al caos y al desprecio mutuo. Bárbara Furiasse, la última heterosexual sobre la Tierra, tiene tres días para encontrar a 'un hombre de verdad' y juntos escapar de la Invasión Travesti. Presentación a cargo del director, Jero de los Santos.",
        "screenings": []
    },
    {
        "id": "las-melancolicas-1971",
        "title": "Las melancólicas",
        "originalTitle": "Las melancólicas",
        "poster": "images/las-melancolicas.jpg",
        "director": "Rafael Moreno Alba",
        "cast": [
            "Analía Gadé",
            "Charo López",
            "María Asquerino",
            "Fernando Guillén",
            "Helga Liné"
        ],
        "year": 1971,
        "duration": 110,
        "country": "España",
        "genres": [
            "Terror",
            "Drama",
            "Gótico",
            "Culto"
        ],
        "synopsis": "Una mujer es puesta bajo el cuidado de un doctor tras el fallecimiento de su madre, que había sido sometida a un exorcismo. Tania, una paciente de asilo, sufre graves efectos conductuales tras aquella trágica pérdida, adentrándose en una espiral de delirios, opresión y locura en un lúgubre sanatorio.",
        "screenings": []
    },
    {
        "id": "the-chaser-2008",
        "title": "The Chaser",
        "originalTitle": "Chugyeogja",
        "poster": "images/the-chaser.jpg",
        "director": "Na Hong-jin",
        "cast": [
            "Kim Yoon-seok",
            "Ha Jung-woo",
            "Seo Young-hee",
            "Koo Bon-woong",
            "Kim Yoo-jung"
        ],
        "year": 2008,
        "duration": 125,
        "country": "Corea del Sur",
        "genres": [
            "Thriller",
            "Acción",
            "Crimen",
            "Cine negro"
        ],
        "synopsis": "Jung-ho, un antiguo detective convertido en proxeneta, descubre que varias de sus chicas han desaparecido tras acudir a los servicios de un mismo cliente. Cuando una de sus empleadas actuales desaparece de la misma forma, decide investigar por su cuenta, desatando una carrera contrarreloj desesperada y violenta por atrapar a un sádico asesino en serie antes de que sea demasiado tarde.",
        "screenings": []
    },
    {
        "id": "stockholm-2013",
        "title": "Stockholm",
        "originalTitle": "Stockholm",
        "poster": "images/stockholm.jpg",
        "director": "Rodrigo Sorogoyen",
        "cast": [
            "Aura Garrido",
            "Javier Pereira"
        ],
        "year": 2013,
        "duration": 90,
        "country": "España",
        "genres": [
            "Drama",
            "Romance",
            "Cine independiente"
        ],
        "synopsis": "Un chico se enamora de una chica en una fiesta y hace todo lo posible por conquistarla durante una larga noche por las calles de Madrid. Lo que empieza como un juego de seducción nocturno da un giro totalmente inesperado al amanecer, desvelando capas mucho más oscuras y complejas en la relación.",
        "screenings": []
    },
    {
        "id": "re-animator-1985",
        "title": "Re-Animator",
        "originalTitle": "Re-Animator",
        "poster": "images/re-animator.jpg",
        "director": "Stuart Gordon",
        "cast": [
            "Jeffrey Combs",
            "Bruce Abbott",
            "Barbara Crampton",
            "David Gale",
            "Robert Sampson"
        ],
        "year": 1985,
        "duration": 84,
        "country": "Estados Unidos",
        "genres": [
            "Terror",
            "Comedia negra",
            "Ciencia ficción",
            "Culto"
        ],
        "synopsis": "Herbert West, un brillante y megalómano estudiante de medicina con teorías más que cuestionables sobre la reanimación de tejidos muertos, se muda a la Universidad de Miskatonic. Allí convence a su compañero de piso para probar su suero fluorescente experimental con cadáveres humanos, desatando una espiral de desastres grotescos, hilarantes y sanguinolentos.",
        "screenings": []
    },
    {
        "id": "el-arreglo-1983",
        "title": "El arreglo",
        "originalTitle": "El arreglo",
        "poster": "images/el-arreglo.jpg",
        "director": "José Antonio Zorrilla",
        "cast": [
            "Eusebio Poncela",
            "Julián Mateos",
            "Ovidi Montllor",
            "Charo López",
            "Agustín González"
        ],
        "year": 1983,
        "duration": 103,
        "country": "España",
        "genres": [
            "Thriller",
            "Cine negro",
            "Drama"
        ],
        "synopsis": "Un hombre se ve involucrado en una trama de chanchullos, corrupción y negocios oscuros en los bajos fondos, intentando resolver una situación personal y económica compleja mientras los intereses que le rodean complican cada uno de sus pasos.",        
        "screenings": []
    },
    {
        "id": "a-tiro-limpio-1963",
        "title": "A tiro limpio",
        "originalTitle": "A tiro limpio",
        "poster": "images/a-tiro-limpio.jpg",
        "director": "Francisco Pérez-Dolz",
        "cast": [
            "José Suárez",
            "Luis Peña",
            "Cándida Losada",
            "Antonio Casas",
            "Carlos Otero"
        ],
        "year": 1963,
        "duration": 86,
        "country": "España",
        "genres": [
            "Cine negro",
            "Thriller",
            "Crimen"
        ],
        "synopsis": "Para crear una banda profesional de atracadores en Barcelona, Martín y el francés Antoine se ponen en contacto con Román para que les consiga armas y un cuarto miembro. Mientras Marisa, la novia de Román, busca cambiar de vida sin éxito, Román intenta convencer a Jordi 'el Picas', un antiguo atracador que trabaja en una masía, para que se una al grupo.",        
        "screenings": []
    },
{
        "id": "a-tiro-limpio-1996",
        "title": "A tiro limpio",
        "originalTitle": "A tiro limpio",
        "poster": "images/a-tiro-limpio-1996.jpg",
        "director": "Jesús Mora",
        "cast": [
            "Toni Cantó",
            "Adolfo Fernández",
            "Roman Lúknar",
            "Luís Rodrigues",
            "María Asquerino",
            "Francesc Orella"
        ],
        "year": 1996,
        "duration": 87,
        "country": "España",
        "genres": [
            "Thriller",
            "Cine negro"
        ],
        "synopsis": "Rozando la treintena, Román quiere cambiar su vida. Sueña con comprarse un barco velero y navegar con su actual pareja. Pero lo que parece imposible cambiará cuando se reencuentre con su viejo amigo Martín. Martín tiene un nuevo plan para ganar mucho dinero, como ya ocurrió algunos años atrás sin éxito alguno… Esta vez Román y Martín piensan que será diferente.",
        "screenings": []
    },
    {
        "id": "canino-2009",
        "title": "Canino",
        "originalTitle": "Kynodontas",
        "poster": "images/canino.jpg",
        "director": "Yorgos Lanthimos",
        "cast": [
            "Christos Stergioglou",
            "Michele Valley",
            "Aggela Papaselia",
            "Hristos Passalis",
            "Marianna Tsoni",
            "Mary Tsoni"
        ],
        "year": 2009,
        "duration": 94,
        "country": "Grecia",
        "genres": [
            "Drama",
            "Thriller psicológico",
            "Cine de autor"
        ],
        "synopsis": "Un matrimonio y sus tres hijos viven en una mansión rodeada por una gran valla. Los hijos nunca han salido de la propiedad y sus padres los educan bajo sus propias reglas y un vocabulario inventado, aislándolos por completo de la realidad exterior hasta que un día una grieta en su sistema empieza a alterar la dinámica familiar.",
        "screenings": []
    },
    {
        "id": "los-brujos-inocentes-1960",
        "title": "Los brujos inocentes",
        "originalTitle": "Niewinni czarodzieje",
        "poster": "images/los-brujos-inocentes.jpg",
        "director": "Andrzej Wajda",
        "cast": [
            "Tadeusz Łomnicki",
            "Krystyna Stypułkowska",
            "Wanda Koczeska",
            "Kalina Jędrusik",
            "Roman Polanski",
            "Jerzy Skolimowski"
        ],
        "year": 1960,
        "duration": 87,
        "country": "Polonia",
        "genres": [
            "Drama",
            "Romance",
            "Cine de autor"
        ],
        "synopsis": "Un joven médico deportista y una enigmática muchacha se conocen fortuitamente en un club de jazz de Varsovia durante una noche. A lo largo de las horas siguientes, ambos entablan un juego de seducción, ambigüedad y ocultamiento mutuo, reflejando las inquietudes y la mentalidad de la juventud urbana contemporánea.",
        "screenings": []
    },
    {
        "id": "maspalomas-2025",
        "title": "Maspalomas",
        "originalTitle": "Maspalomas",
        "poster": "images/maspalomas.jpg",
        "director": "Jose Mari Goenaga",
        "cast": [
            "José Ramón Soroiz",
            "Nagore Aranburu",
            "Kandido Uranga"
        ],
        "year": 2025,
        "duration": 115,
        "country": "España",
        "genres": [
            "Drama"
        ],
        "synopsis": "Vicente es un septuagenario que disfruta de su jubilación viviendo en Maspalomas, Gran Canaria. Cuando sufre un ictus será trasladado a San Sebastián, en donde vive su hija Nerea, pero, como necesita muchos cuidados, su hija decide ingresarlo en una residencia. Allí Vicente decide ocultar su condición de homosexual, lo que no será fácil, especialmente con su extrovertido compañero de habitación.",
        "screenings": []
    },
    {
        "id": "vidas-errantes-1984",
        "title": "Vidas errantes",
        "originalTitle": "Vidas errantes",
        "poster": "images/vidas-errantes.jpg",
        "director": "Juan Antonio de la Riva",
        "cast": [
            "Salvador Sánchez",
            "Patricia Reyes Spíndola",
            "David Anguiano",
            "Juan Salas",
            "Josefina Echánove"
        ],
        "year": 1984,
        "duration": 90,
        "country": "México",
        "genres": [
            "Drama"
        ],
        "synopsis": "Un hombre recorre los pueblos de la sierra de Durango junto a su familia, cargando con un proyector de cine de 16 mm para ofrecer funciones ambulantes en plazas y salones parroquiales. La película muestra la vida cotidiana de esta familia y su relación con las comunidades que visitan a través del cine.",
        "screenings": []
    },
    {
        "id": "katyn-2007",
        "title": "Katyń",
        "originalTitle": "Katyń",
        "poster": "images/katyn.jpg",
        "director": "Andrzej Wajda",
        "cast": [
            "Andrzej Chyra",
            "Maja Ostaszewska",
            "Artur Żmijewski"
        ],
        "year": 2007,
        "duration": 122,
        "country": "Polonia",
        "genres": [
            "Drama",
            "Bélico",
            "Histórico"
        ],
        "synopsis": "En 1940, al inicio de la Segunda Guerra Mundial, miles de oficiales polacos hechos prisioneros por el ejército soviético son ejecutados en el bosque de Katyn. Wajda narra la masacre y sus décadas de silenciamiento desde el punto de vista de las mujeres que esperaron en vano el regreso de sus maridos e hijos.",
        "screenings": []
    },
    {
        "id": "sombras-en-el-paraiso-1986",
        "title": "Sombras en el paraíso",
        "originalTitle": "Varjoja paratiisissa",
        "poster": "images/sombras-en-el-paraiso.jpg",
        "director": "Aki Kaurismäki",
        "cast": [
            "Matti Pellonpää",
            "Kati Outinen",
            "Sakari Kuosmanen"
        ],
        "year": 1986,
        "duration": 74,
        "country": "Finlandia",
        "genres": [
            "Comedia romántica",
            "Drama"
        ],
        "synopsis": "Nikander es un basurero, tímido y silencioso, que conduce un camión. Illona es una cajera de supermercado, con ambiciones y carácter, pero que no ha tenido suerte en la vida y ha perdido sus trabajos anteriores. Ambos se conocerán. Surgirá el amor y quién sabe si la felicidad.",
        "screenings": []
    },
    {
        "id": "up-2009",
        "title": "Up",
        "originalTitle": "Up",
        "poster": "images/up.jpg",
        "director": "Pete Docter",
        "cast": [
            "Edward Asner",
            "Jordan Nagai",
            "Christopher Plummer",
            "John Ratzenberger",
            "Delroy Lindo"
        ],
        "year": 2009,
        "duration": 96,
        "country": "Estados Unidos",
        "genres": [
            "Animación",
            "Aventuras",
            "Comedia dramática"
        ],
        "synopsis": "Carl Fredricksen es un vendedor de globos jubilado de 78 años que, dispuesto a cumplir una promesa hecha a su difunta esposa, ata miles de globos a su casa y vuela hacia Sudamérica en busca de las Cataratas del Paraíso. Sin embargo, descubre demasiado tarde que viaja acompañado involuntariamente por Russell, un optimista niño explorador de ocho años.",
        "screenings": []
    },
    {
        "id": "fin-de-la-jornada-1939",
        "title": "Fin de jornada",
        "originalTitle": "La Fin du jour",
        "poster": "images/fin-de-la-jornada.jpg",
        "director": "Julien Duvivier",
        "cast": [
            "Michel Simon",
            "Victor Francen",
            "Jules Raimu",
            "Madeleine Ozeray",
            "Pierre Magnier"
        ],
        "year": 1939,
        "duration": 105,
        "country": "Francia",
        "genres": [
            "Drama"
        ],
        "synopsis": "En un asilo subvencionado para actores teatrales retirados y sin recursos conviven varios veteranos de la escena que, alejados de los escenarios, continúan representando los papeles de su juventud, alimentando rivalidades del pasado y enfrentándose al olvido con dignidad y melancolía.",
        "screenings": []
    },
    {
        "id": "allemagne-annee-90-neuf-zero-1991",
        "title": "Allemagne année 90 neuf zéro",
        "originalTitle": "Allemagne année 90 neuf zéro",
        "poster": "images/allemagne-annee-90.jpg",
        "director": "Jean-Luc Godard",
        "cast": [
            "Eddie Constantine",
            "Hanns Zischler",
            "Claudia Michelsen"
        ],
        "year": 1991,
        "duration": 62,
        "country": "Francia",
        "genres": [
            "Drama",
            "Cine ensayo"
        ],
        "synopsis": "Recién caído el Muro de Berlín, el agente secreto Lemmy Caution —treinta años infiltrado como topo en Berlín Este— vaga sin rumbo por un país que ya no necesita espías, cruzando una Alemania reunificada sembrada de fantasmas de su propia historia. Godard reencuentra así, veintiséis años después de Alphaville, al mismo personaje interpretado por un envejecido Eddie Constantine, en la que sería su última actuación.",
        "screenings": []
    },
    {
        "id": "esa-pareja-feliz-1951",
        "title": "Esa pareja feliz",
        "originalTitle": "Esa pareja feliz",
        "poster": "images/esa-pareja-feliz.jpg",
        "director": "Juan Antonio Bardem y Luis García Berlanga",
        "cast": [
            "Fernando Fernán Gómez",
            "Elvira Quintillá",
            "Félix Fernández",
            "Antonio Riquelme",
            "José Luis Ozores"
        ],
        "year": 1951,
        "duration": 88,
        "country": "España",
        "genres": [
            "Comedia dramática",
            "Costumbrismo"
        ],
        "synopsis": "Juan, un modesto electricista de cine, y su esposa Carmen malviven en Madrid con grandes dificultades económicas. Un día, tras una serie de enredos fortuitos, son elegidos como «la pareja feliz» del año, lo que les concede una serie de regalos y premios de la época. Sin embargo, antes de poder disfrutarlos, tendrán que superar una jornada caótica y repleta de imprevistos que pondrá a prueba su relación y sus aspiraciones.",
        "screenings": [

        ]
    },
    {
        "id": "el-inquilino-1958",
        "title": "El inquilino",
        "originalTitle": "El inquilino",
        "poster": "images/el-inquilino.jpg",
        "director": "José Antonio Nieves Conde",
        "cast": [
            "Fernando Fernán Gómez",
            "María Rosa Salgado",
            "Dieter Glasse",
            "José Marco Davó",
            "Aníbal Vela"
        ],
        "year": 1958,
        "duration": 85,
        "country": "España",
        "genres": [
            "Drama",
            "Cine negro"
        ],
        "synopsis": "Don Pablo, un modesto empleado de banca con una numerosa familia, sufre un auténtico calvario cuando el propietario del piso de alquiler donde vive decide echarle. A partir de ese momento, y en medio de una severa crisis de vivienda en Madrid, emprende una desesperada y angustiosa búsqueda por encontrar un nuevo hogar asequible mientras el desahucio se cierne sobre los suyos.",
        "screenings": []
    },
    {
        "id": "angustia-1947",
        "title": "Angustia",
        "originalTitle": "Angustia",
        "poster": "images/angustia-1947.jpg",
        "director": "José Antonio Nieves Conde",
        "cast": [
            "Rafael Luis Calvo",
            "Manolo Morán",
            "Mara Garcés",
            "Jesús Tordesillas",
            "Julia Lajos"
        ],
        "year": 1947,
        "duration": 85,
        "country": "España",
        "genres": [
            "Drama",
            "Cine negro",
            "Thriller psicológico"
        ],
        "synopsis": "Un drama psicológico de atmósfera opresiva donde los conflictos morales, la culpa y las tensiones entre los personajes desencadenan una espiral de inquietud y suspense al límite.",
        "screenings": []
    },
    {
        "id": "restauraciones-recientes-manuel-perez-sala",
        "title": "Restauraciones recientes: Cortometrajes de Manuel Pérez Sala",
        "originalTitle": "Restauraciones recientes: Cortometrajes de Manuel Pérez Sala",
        "poster": "images/restauraciones-manuel-perez-sala.jpg",
        "director": "Manuel Pérez-Sala",
        "cast": [
            "Eugenio Cotallo"
        ],
        "year": 2025,
        "duration": 80,
        "country": "España",
        "genres": [
            "Documental",
            "Cortometrajes",
            "Patrimonio cinematográfico"
        ],
        "synopsis": "Sesión especial de cortometrajes restaurados de Manuel Pérez Sala que incluye tres obras clave: 'Montehermoso, boda extremeña' (1957), un documental etnográfico sobre las costumbres y ritos tradicionales; 'Norba Caesarina' (1959), un paseo fílmico y comedia costumbrista por el casco antiguo de Cáceres; y 'Éxodo de salvación (Ntra. Señora de la Montaña)' (1954), recreación de la vida del ermitaño Francisco Paniagua considerada su obra más relevante.",
        "screenings": []
    },
    {
        "id": "el-hombre-de-hierro-1981",
        "title": "El hombre de hierro",
        "originalTitle": "Człowiek z żelaza",
        "poster": "images/el-hombre-de-hierro.jpg",
        "director": "Andrzej Wajda",
        "cast": [
            "Jerzy Radziwiłowicz",
            "Krystyna Janda",
            "Marian Opania"
        ],
        "year": 1981,
        "duration": 156,
        "country": "Polonia",
        "genres": [
            "Drama",
            "Cine político",
            "Histórico"
        ],
        "synopsis": "En el Gdansk de 1980, en plena huelga de los astilleros que dará origen al sindicato Solidaridad, el periodista Winkel recibe el encargo de elaborar un reportaje que desacredite a Maciek Tomczyk, uno de los líderes de la protesta.",
        "screenings": []
    },
    {
        "id": "angustia-1987",
        "title": "Angustia",
        "originalTitle": "Angustia",
        "poster": "images/angustia-1987-bigas.jpg",
        "director": "Bigas Luna",
        "cast": [
            "Zelda Rubinstein",
            "Michael Lerner",
            "Àngels Gonyalons",
            "Nat Simons",
            "Gustavo Salmerón"
        ],
        "year": 1987,
        "duration": 80,
        "country": "España",
        "genres": [
            "Terror",
            "Thriller psicológico",
            "Cine dentro del cine"
        ],
        "synopsis": "Un psiquiatra somete a sus pacientes a técnicas de control mental mediante mensajes subliminales. Paralelamente, en la sala de un cine de barrio, un acomodador psicópata y sumiso a los deseos de su autoritaria madre comienza una espiral de crímenes sangrientos, creando una estructura narrativa en la que los espectadores de la película dentro de la pantalla se convierten en víctimas del terror.",
        "screenings": []
    },
    {
        "id": "ariel-1988",
        "title": "Ariel",
        "originalTitle": "Ariel",
        "poster": "images/ariel.jpg",
        "director": "Aki Kaurismäki",
        "cast": [
            "Turo Pajala",
            "Susanna Haavisto",
            "Eetu Hilkamo",
            "Matti Pellonpää",
            "Erkki Pajala"
        ],
        "year": 1988,
        "duration": 73,
        "country": "Finlandia",
        "genres": [
            "Drama",
            "Cine negro",
            "Comedia dramática"
        ],
        "synopsis": "Tras el cierre de la mina en la que trabajaba y el trágico suicidio de su padre, un minero finlandés empaca sus pocas pertenencias en un descapotable blanco y emprende camino hacia Helsinki en busca de una nueva vida. En la capital, entre empleos precarios y una serie de desafortunados encuentros, conoce a una madre soltera con la que intentará trazar un plan de huida hacia un futuro mejor.",
        "screenings": []
    },
    {
        "id": "la-edad-de-oro-1930",
        "title": "La edad de oro",
        "originalTitle": "L'Âge d'or",
        "poster": "images/la-edad-de-oro.jpg",
        "director": "Luis Buñuel",
        "cast": [
            "Gaston Modot",
            "Lya Lys",
            "Caridad de Laberdesque",
            "Max Ernst",
            "Pierre Prévert",
            "Lionel Salem"
        ],
        "year": 1930,
        "duration": 63,
        "country": "Francia",
        "genres": [
            "Surrealismo",
            "Drama",
            "Cine de autor"
        ],
        "synopsis": "A través de una estructura episódica y onírica, la película narra los desesperados y frustrados intentos de un hombre y una mujer por consumar su amor en un entorno social hostil, plagado de hipocresía burguesa, convencionalismos morales e instituciones religiosas que obstaculizan su pasión.",
        "screenings": []
    },
    {
        "id": "marlene-1984",
        "title": "Marlene",
        "originalTitle": "Marlene",
        "poster": "images/marlene.jpg",
        "director": "Maximilian Schell",
        "cast": [
            "Marlene Dietrich"
        ],
        "year": 1984,
        "duration": 126,
        "country": "Alemania Occidental",
        "genres": [
            "Documental",
            "Biografía"
        ],
        "synopsis": "Documental sobre la mítica actriz y cantante Marlene Dietrich. Reacia a dejarse filmar en su vejez, la propia Dietrich colabora en el proyecto únicamente a través de su voz, entablando un complejo duelo dialéctico con el director Maximilian Schell mientras se repasan fragmentos de sus películas, grabaciones de archivo y los mitos de su carrera cinematográfica.",
        "screenings": []
    },
    {
        "id": "el-director-de-orquesta-1980",
        "title": "El director de orquesta",
        "originalTitle": "Dyrygent",
        "poster": "images/el-director-de-orquesta.jpg",
        "director": "Andrzej Wajda",
        "cast": [
            "John Gielgud",
            "Krystyna Janda",
            "Andrzej Seweryn"
        ],
        "year": 1980,
        "duration": 101,
        "country": "Polonia",
        "genres": [
            "Drama",
            "Cine de autor"
        ],
        "synopsis": "Jan Lasocki, anciano director de orquesta polaco afincado en Nueva York desde hace cincuenta años, conoce en la ciudad a Marta, una joven violinista becada que resulta ser hija de la mujer que rompió su corazón. Su visita al pueblo natal de ambos para dirigir a la orquesta local —cuyo titular es el propio marido de Marta— remueve viejos amores y nuevos celos.",
        "screenings": []
    },
    {
        "id": "un-verano-en-casa-del-abuelo-1984",
        "title": "Un verano en casa del abuelo",
        "originalTitle": "Dong-dong de jia qi",
        "poster": "images/un-verano-en-casa-del-abuelo.jpg",
        "director": "Hou Hsiao-hsien",
        "cast": [
            "Chi-Kuang Wang",
            "Shu-Chen Li",
            "Bor-Jeng Chen"
        ],
        "year": 1984,
        "duration": 97,
        "country": "Taiwán",
        "genres": [
            "Drama",
            "Cine de autor",
            "Coming-of-age"
        ],
        "synopsis": "Un niño y su hermana son enviados a casa de sus abuelos para pasar con ellos una temporada, debido a que su madre está enferma. Los abuelos viven una vida tranquila en la campiña de Taiwán. Al principio la vida será difícil para los recién llegados, porque las relaciones con sus abuelos son tensas. Sin embargo, poco a poco las cosas cambiarán y pasarán unos días inolvidables.",
        "screenings": []
    },
    {
        "id": "throw-down-2004",
        "title": "Throw Down",
        "originalTitle": "Yau doh lung fu bong",
        "poster": "images/throw-down.jpg",
        "director": "Johnnie To",
        "cast": [
            "Louis Koo",
            "Aaron Kwok",
            "Cherrie Ying",
            "Tony Leung Ka-fai",
            "Eddie Cheung"
        ],
        "year": 2004,
        "duration": 95,
        "country": "Hong Kong",
        "genres": [
            "Drama",
            "Acción",
            "Cine negro"
        ],
        "synopsis": "En el mundo de los clubs nocturnos, casas de apuestas y locales de karaoke de Hong Kong, un ex campeón de judo convertido en dueño de club, alcoholizado y hundido por las deudas, un joven aspirante que reta a cualquiera a pelear y una cantante que sueña con ser estrella terminan uniendo sus destinos. Entre ellos se teje una amistad que les ayudará a levantarse, una y otra vez, de sus propias caídas.",
        "screenings": []
    },
    {
        "id": "cortometrajes-fernando-villaverde",
        "title": "Cortometrajes (1963, 1964, 1972)",
        "originalTitle": "Cortometrajes de Fernando Villaverde",
        "poster": "images/cortometrajes-fernando-villaverde.jpg",
        "director": "Fernando Villaverde",
        "cast": [],
        "year": 1972,
        "duration": 90,
        "country": "Cuba / Estados Unidos",
        "genres": [
            "Cortometrajes",
            "Documental",
            "Comedia romántica",
            "Cine experimental"
        ],
        "synopsis": "Programa de cortometrajes de Fernando Villaverde que incluye tres obras: 'El parque' (1963), un retrato documental de la vida en el Parque Central de La Habana; 'Elena' (1964), comedia romántica ambientada en los últimos años de la dictadura de Batista sobre una joven que intenta reunirse con su amante revolucionario; y 'A Lady's Home Journal' (1972), un recorrido por la vida real y/o imaginaria de una mujer dentro de su casa.",
        "screenings": []
    },
    {
        "id": "danton-1983",
        "title": "Danton",
        "originalTitle": "Danton",
        "poster": "images/danton.jpg",
        "director": "Andrzej Wajda",
        "cast": [
            "Gérard Depardieu",
            "Wojciech Pszoniak",
            "Anne Alliger",
            "Patrice Chéreau",
            "Roland Blanche"
        ],
        "year": 1983,
        "duration": 136,
        "country": "Francia / Polonia",
        "genres": [
            "Drama",
            "Histórico",
            "Cine político"
        ],
        "synopsis": "En la primavera de 1794, Georges Danton regresa a París encontrándose con un clima de terror y ejecuciones masivas impuesto por el Comité de Salvación Pública liderado por Robespierre. Defensor de la moderación y de frenar la sangría revolucionaria, Danton se enfrentará dialéctica y políticamente a su antiguo aliado en un duelo a muerte donde se debate el destino de la Revolución.",
        "screenings": []
    },
    {
        "id": "restauraciones-cortometrajes-setenta",
        "title": "Restauraciones recientes, cortometrajes de los 70",
        "originalTitle": "Restauraciones recientes, cortometrajes de los 70",
        "poster": "images/restauraciones-cortometrajes-70.jpg",
        "director": "Varios autores",
        "cast": [
            "Manoel Bermúdez",
            "Miguel A. Saavedra",
            "María Vilanova",
            "Xosé Mauriño"
        ],
        "year": 1977,
        "duration": 120,
        "country": "España",
        "genres": [
            "Cortometrajes",
            "Cine gallego",
            "Patrimonio cinematográfico"
        ],
        "synopsis": "Programa doble de cortometrajes restaurados de los años setenta que incluye cinco obras clave del cine gallego: 'Fendetestas' (1975) de Antonio F. Simón, sobre un salteador de caminos en los años cuarenta; 'Illa' (1975) de Carlos A. López Piñeiro, testimonio de una isla marinera transformada en complejo turístico; 'O herdeiro' (1976) de Miguel Gato, sobre el legado rural; 'O cadaleito' (1976) de Enrique Baixeras, una venganza cruel en el medio rural gallego; y 'O pai de Migueliño' (1977) de Miguel Castelo, la memoria de la emigración europea. Sesión precedida de presentación a cargo de Jaime Pena, director de Filmoteca de Galicia (CGAI).",
        "screenings": []
    },
    {
        "id": "la-chica-de-la-fabrica-de-cerillas-1990",
        "title": "La chica de la fábrica de cerillas",
        "originalTitle": "Tulitikkutehtaan tyttö",
        "poster": "images/la-chica-de-la-fabrica-de-cerillas.jpg",
        "director": "Aki Kaurismäki",
        "cast": [
            "Kati Outinen",
            "Elina Salo",
            "Esko Nikkari",
            "Vesa Vierikko",
            "Reino Alestalo"
        ],
        "year": 1990,
        "duration": 69,
        "country": "Finlandia",
        "genres": [
            "Drama",
            "Cine de autor"
        ],
        "synopsis": "Iris es una joven gris y silenciosa que trabaja en una cadena de montaje de una fábrica de cerillas. Vive con su madre y su padrastro, quienes la explotan económicamente y la tratan con absoluta indiferencia. Su vida transcurre en una monotonía desoladora hasta que, tras una noche en la que cree encontrar una vía de escape, decide trazar una fría y meticulosa venganza contra todos aquellos que la han pisoteado.",
        "screenings": []
    },
    {
        "id": "twenty-four-eyes-1954",
        "title": "Twenty-Four Eyes",
        "originalTitle": "Nijūshi no hitomi",
        "poster": "images/twenty-four-eyes.jpg",
        "director": "Keisuke Kinoshita",
        "cast": [
            "Hideko Takamine",
            "Yujiro Ishigaki",
            "Shizuko Azuma",
            "Takahiro Tamura",
            "Banjun Togure"
        ],
        "year": 1954,
        "duration": 156,
        "country": "Japón",
        "genres": [
            "Drama",
            "Cine bélico",
            "Melodrama"
        ],
        "synopsis": "En 1928, una idealista y moderna maestra recién llegada a una remota isla japonesa comienza a dar clase a un grupo de doce niños de primer curso (sus veinticuatro ojos). A lo largo de las siguientes dos décadas, marcadas por la creciente sombra del militarismo y la Segunda Guerra Mundial, la profesora y sus alumnos experimentarán los drásticos cambios de la historia y el dolor de la separación, manteniendo un profundo vínculo afectivo a través de los años.",
        "screenings": []
    },
    {
        "id": "afterimage-2016",
        "title": "Afterimage",
        "originalTitle": "Powidoki",
        "poster": "images/afterimage.jpg",
        "director": "Andrzej Wajda",
        "cast": [
            "Bogusław Linda",
            "Zofia Wichłacz",
            "Bronisława Zamachowska",
            "Aleksandra Justa",
            "Szymon Bobrowski"
        ],
        "year": 2016,
        "duration": 98,
        "country": "Polonia",
        "genres": [
            "Drama",
            "Biografía",
            "Cine histórico"
        ],
        "synopsis": "A comienzos de los años cincuenta, el pintor vanguardista Władysław Strzemiński, profesor muy querido en la Escuela Superior de Bellas Artes de Łódź pese a haber perdido un brazo y una pierna en la guerra, se niega a plegarse al realismo socialista impuesto por el régimen estalinista. Su desafío le costará el puesto, la posibilidad de exponer y, finalmente, la vida.",
        "screenings": []
    },
    {
        "id": "granny-project-2017",
        "title": "Granny Project",
        "originalTitle": "Granny Project",
        "poster": "images/granny-project.jpg",
        "director": "Bálint Révész",
        "cast": [
            "Ágnes Nemes",
            "Carl Levinson",
            "Judith Shillman",
            "Bálint Révész"
        ],
        "year": 2017,
        "duration": 89,
        "country": "Hungría / Reino Unido",
        "genres": [
            "Documental",
            "Road movie"
        ],
        "synopsis": "Tres nietos emprenden un viaje con sus respectivas abuelas. Se trata de un documental que es un viaje anárquico al pasado, una road movie en donde saldrán a relucir temas clásicos y cuestiones prohibidas. Brilla la madurez de las mujeres mayores y también se experimenta un proceso de madurez en los más jóvenes a la vez que se retrata el espíritu de la juventud actual.",
        "screenings": []
    },
    {
        "id": "lo-que-queda-de-ti-2024",
        "title": "Lo que queda de ti",
        "originalTitle": "Lo que queda de ti",
        "poster": "images/lo-que-queda-de-ti.jpg",
        "director": "Gala Gracia",
        "cast": [
            "Laia Manzanares",
            "Ángela Cervantes",
            "Anna Tenta"
        ],
        "year": 2024,
        "duration": 91,
        "country": "España",
        "genres": [
            "Drama"
        ],
        "synopsis": "Sara está a punto de cumplir su sueño de grabar un disco de jazz en Nueva York. Pero cuando su padre muere se ve obligada a regresar a España, a su pueblo del pirineo. Allí se reunirá con su hermana para hacer frente a la herencia: una granja con su rebaño. Sara se siente culpable por su ausencia y está dispuesta a seguir la vida sencilla que tuvo su padre, aún a costa de renunciar a sus sueños.",
        "screenings": []
    },
    {
        "id": "en-el-estanque-dorado-1981",
        "title": "En el estanque dorado",
        "originalTitle": "On Golden Pond",
        "poster": "images/en-el-estanque-dorado.jpg",
        "director": "Mark Rydell",
        "cast": [
            "Henry Fonda",
            "Katharine Hepburn",
            "Jane Fonda",
            "Doug McKeon",
            "Dabney Coleman"
        ],
        "year": 1981,
        "duration": 109,
        "country": "Estados Unidos",
        "genres": [
            "Drama",
            "Comedia dramática",
            "Cine familiar"
        ],
        "synopsis": "Norman Thayer es un profesor retirado, cascarrabias y con problemas de memoria, que pasa el verano junto a su esposa Ethel en su casa de la oruga de un lago en Nueva England. La apacible rutina estival se altera con la llegada de su hija Chelsea, quien acude a dejar al hijo de su nuevo novio mientras ellos viajan a Europa, lo que obligará a padre e hija a enfrentarse a sus viejas asperezas y desencuentros pendientes.",
        "screenings": []
    },
    {
        "id": "cuando-cae-el-otono-2024",
        "title": "Cuando cae el otoño",
        "originalTitle": "Quand vient l'automne",
        "poster": "images/cuando-cae-el-otono.jpg",
        "director": "François Ozon",
        "cast": [
            "Hélène Vincent",
            "Josiane Balasko",
            "Ludivine Sagnier",
            "Pierre Lottin"
        ],
        "year": 2024,
        "duration": 102,
        "country": "Francia",
        "genres": [
            "Drama",
            "Thriller psicológico"
        ],
        "synopsis": "Michelle, una mujer anciana y respetada, disfruta de su jubilación en un tranquilo pueblo borgoñón junto a su amiga Marie-Claude. Su apacible rutina se ve alterada cuando recibe la visita de su hija Valérie y de su nieto coincidiendo con el inicio de la temporada de caza, desenterrando viejos reproches, secretos inconfesables y una serie de tensiones ocultas que pondrán a prueba sus vínculos.",
        "screenings": []
    },
    {
        "id": "las-senoritas-de-wilko-1979",
        "title": "Las señoritas de Wilko",
        "originalTitle": "Panny z Wilka",
        "poster": "images/las-senoritas-de-wilko.jpg",
        "director": "Andrzej Wajda",
        "cast": [
            "Daniel Olbrychski",
            "Anna Seniuk",
            "Maja Komorowska",
            "Krystyna Janda",
            "Stanisława Celińska"
        ],
        "year": 1979,
        "duration": 116,
        "country": "Polonia",
        "genres": [
            "Drama",
            "Cine de autor",
            "Romántico"
        ],
        "synopsis": "A finales de la década de 1920, Viktor Wiktor es enviado a administrar una granja y decide visitar la finca de Wilko, un lugar donde pasó los felices veranos de su juventud y conoció a cinco hermanas. Su regreso, quince años después de la Primera Guerra Mundial y tras la muerte de una de ellas, remueve los afectos del pasado y despierta en las hermanas fantasías, reproches y nostalgias de un tiempo que ya no volverá.",
        "screenings": []
    },
    {
        "id": "meseta-2019",
        "title": "Meseta",
        "originalTitle": "Meseta",
        "poster": "images/meseta.jpg",
        "director": "Juan Palacios",
        "cast": [],
        "year": 2019,
        "duration": 89,
        "country": "España",
        "genres": [
            "Documental"
        ],
        "synopsis": "En algún lugar de la meseta española, un pastor de ovejas sueña con viajar al Titicaca, un dúo musical retirado recuerda su época dorada, dos niñas buscan pokémons sin suerte y un abuelo recuenta las casas vacías del pueblo para quedarse dormido. Los protagonistas de esta película configuran un mapa para navegar por el pasado, el presente y el futuro del medio rural y de un estilo de vida que parece desvanecerse en el tiempo.",
        "screenings": []
    },
    {
        "id": "el-rio-fuefuki-1960",
        "title": "El río Fuefuki",
        "originalTitle": "Fuefukigawa",
        "poster": "images/el-rio-fuefuki.jpg",
        "director": "Keisuke Kinoshita",
        "cast": [
            "Takahiro Tamura",
            "Kosuke Nozoe",
            "Hideko Takamine",
            "Shuji Oe",
            "Shinji Tanaka"
        ],
        "year": 1960,
        "duration": 118,
        "country": "Japón",
        "genres": [
            "Drama",
            "Cine histórico",
            "Cine bélico"
        ],
        "synopsis": "A lo largo de cuatro generaciones, una familia campesina de la provincia de Kai vive a orillas del río Fuefuki mientras asiste a los devastadores conflictos bélicos que sacuden el Japón del periodo Sengoku, especialmente las campañas del clan Takeda. A través de los años, los hombres de la familia se ven abocados a marchar a la guerra, mientras las mujeres sufren el dolor de la pérdida y la crudeza de un destino marcado por la violencia.",
        "screenings": []
    },
    {
        "id": "cortometrajes-minuca-villaverde",
        "title": "Cortometrajes (1973-1981)",
        "originalTitle": "Cortometrajes de Miñuca Villaverde",
        "poster": "images/cortometrajes-minuca-villaverde.jpg",
        "director": "Miñuca Villaverde",
        "cast": [],
        "year": 1981,
        "duration": 74,
        "country": "Estados Unidos / Cuba",
        "genres": [
            "Cortometrajes",
            "Documental",
            "Cine experimental"
        ],
        "synopsis": "Programa de cortometrajes de Miñuca Villaverde que incluye cuatro obras: 'To My Father' (1973), una carta visual de despedida a su padre exiliado en Texas y al país de origen; 'Blanca Putica (A Girl in Love)' (1973), codirigida junto a Fernando Villaverde sobre un crimen machista; 'Poor Cinderella, still ironing her husband shirt' (1978), ejercicio experimental a partir de descartes en celuloide; y 'Tent City' (1981), crónica documental sobre el campamento improvisado por los refugiados cubanos del Éxodo del Mariel en Miami.",
        "screenings": []
    },
    {
        "id": "farewell-to-spring-1959",
        "title": "Farewell to Spring",
        "originalTitle": "Haru no yokan",
        "poster": "images/farewell-to-spring.jpg",
        "director": "Keisuke Kinoshita",
        "cast": [
            "Hideko Takamine",
            "Keiji Sada",
            "Bunjaku Hanabu",
            "Chisué Ryû"
        ],
        "year": 1959,
        "duration": 105,
        "country": "Japón",
        "genres": [
            "Drama",
            "Melodrama"
        ],
        "synopsis": "A través de las relaciones cotidianas y los silencios de una familia japonesa, la película retrata los conflictos íntimos, las expectativas sociales y los pequeños anhelos de sus protagonistas frente al inexorable paso del tiempo y los cambios en la sociedad nipona de la posguerra.",
        "screenings": []
    },
    {
        "id": "torre-bela-1975",
        "title": "Torre Bela",
        "originalTitle": "Torre Bela",
        "poster": "images/torre-bela.jpg",
        "director": "Thomas Harlan",
        "cast": [],
        "year": 1975,
        "duration": 107,
        "country": "Portugal / Alemania occidental / Italia",
        "genres": [
            "Documental",
            "Cine político",
            "Cine histórico"
        ],
        "synopsis": "Crónica documental rodada sobre el terreno durante la Revolución de los Claveles en Portugal. La película sigue de cerca la histórica ocupación de la finca Torre Bela —perteneciente a los duques de Lafões— por parte de campesinos y jornaleros sin tierras apoyados por el Movimiento de las Fuerzas Armadas, quienes deciden colectivizar la propiedad y autogestionar la tierra en un ejercicio directo de transformación social.",
        "screenings": []
    },
    {
        "id": "carmen-comes-home-1951",
        "title": "Carmen Comes Home",
        "originalTitle": "Karumen kokyō ni kaeru",
        "poster": "images/carmen-comes-home.jpg",
        "director": "Keisuke Kinoshita",
        "cast": [
            "Hideko Takamine",
            "Takeshi Sakamoto",
            "Shuji Sano",
            "Kuniko Igawa",
            "Keiji Sada"
        ],
        "year": 1951,
        "duration": 86,
        "country": "Japón",
        "genres": [
            "Comedia",
            "Cine musical",
            "Sátira"
        ],
        "synopsis": "Lily Carmen, una bailarina de striptease de Tokio, decide regresar triunfal y acompañada de su amiga artista a su pueblo natal en la zona rural de Japón. Su llegada provoca un enorme revuelo entre los aldeanos: mientras unos quedan escandalizados por sus modales modernos y atrevidos, otros intentan sacar provecho de su supuesta fama y sofisticación metropolitana, desatando una serie de enredos tan divertidos como reveladores.",
        "screenings": []
    },
{
        "id": "tierra-1930",
        "title": "Tierra",
        "originalTitle": "Zemlya",
        "poster": "images/tierra.jpg",
        "director": "Aleksandr Dovzhenko",
        "cast": [
            "Stepan Shkurat",
            "Semyon Svashenko",
            "Yuliya Solntseva"
        ],
        "year": 1930,
        "duration": 95,
        "country": "Unión Soviética",
        "genres": [
            "Drama",
            "Cine mudo",
            "Cine clásico"
        ],
        "synopsis": "Cuando un viejo campesino ucraniano se dispone a morir, su nieto Vasil decide proponer al colectivo de trabajadores que compren un tractor para, de esa manera, poder seguir cultivando la tierra sin depender de los terratenientes ni de las dificultades de la tierra. Sesión precedida de presentación a cargo de Marta García Larriu, directora de Another Way.",
        "screenings": []
    },
    {
        "id": "un-amor-inmortal-1961",
        "title": "Un amor inmortal",
        "originalTitle": "Eien no hito",
        "poster": "images/un-amor-inmortal.jpg",
        "director": "Keisuke Kinoshita",
        "cast": [
            "Hideko Takamine",
            "Tatsuya Nakadai",
            "Akira Takarada",
            "Keiji Sada",
            "Chisué Ryû"
        ],
        "year": 1961,
        "duration": 108,
        "country": "Japón",
        "genres": [
            "Drama",
            "Cine histórico",
            "Melodrama"
        ],
        "synopsis": "Japón, años 30. Sadako y Heikichi son dos jóvenes campesinos profundamente enamorados cuyos planes de futuro se truncan cuando Sadako es obligada por su familia a casarse con el hijo del terrateniente local, un hombre déspota y desequilibrado. A lo largo de los años marcados por la guerra y los cambios sociales, el acoso implacable del marido y el dolor del amor prohibido desatarán una espiral de tragedia y venganza que perdurará décadas.",
        "screenings": []
    },
    {
        "id": "ander-eta-yul-1988",
        "title": "Ander eta Yul",
        "originalTitle": "Ander eta Yul",
        "poster": "images/ander-eta-yul.jpg",
        "director": "Ana Díez",
        "cast": [
            "Miguel Munárriz",
            "Isidoro Fernández",
            "Carmen Pardo"
        ],
        "year": 1988,
        "duration": 110,
        "country": "España",
        "genres": [
            "Drama",
            "Cine político"
        ],
        "synopsis": "Ander, excarcelado después de cumplir condena, vuelve a su casa paterna. El regreso le devuelve la nostalgia de una familia con la que había cortado cualquier tipo de relación y el paisaje urbano le sitúa ante un amor que llega a rozar. La vuelta le reencuentra con Yul, su mejor amigo, que probablemente le sustituyó en casa cuando él decidió marcharse. Sin embargo, la sociedad en la que viven les emplaza, sin que puedan hacer nada por impedirlo, ante un destino que se manifestará implacable. Sesión precedida de presentación a cargo de la directora Ana Díez y Joxean Fernández.",
        "screenings": []
    },
    {
        "id": "local-hero-1983",
        "title": "Un tipo genial",
        "originalTitle": "Local Hero",
        "poster": "images/local-hero.jpg",
        "director": "Bill Forsyth",
        "cast": [
            "Burt Lancaster",
            "Peter Riegert",
            "Denis Lawson",
            "Fulton Mackay",
            "Jenny Seagrove"
        ],
        "year": 1983,
        "duration": 111,
        "country": "Reino Unido",
        "genres": [
            "Comedia",
            "Comedia dramática"
        ],
        "synopsis": "MacIntyre es un ambicioso y joven ejecutivo de una gran compañía petrolera en Houston que es enviado a un pequeño y pintoresco pueblo pesquero en la costa de Escocia. Su misión es comprar todo el territorio para construir una gigantesca refinería y una terminal petrolera. Sin embargo, a medida que se compenetra con los excéntricos y hospitalarios lugareños y se deja embriagar por la belleza y la tranquilidad del paisaje, sus prioridades y su visión del mundo empezarán a cambiar por completo.",
        "screenings": []
    },
    {
        "id": "el-mal-no-existe-2023",
        "title": "El mal no existe",
        "originalTitle": "Aku wa sonzai shinai",
        "poster": "images/el-mal-no-existe.jpg",
        "director": "Ryusuke Hamaguchi",
        "cast": [
            "Hitoshi Omika",
            "Ryo Nishikawa",
            "Ryuji Kosaka",
            "Ayaka Shibutani"
        ],
        "year": 2023,
        "duration": 106,
        "country": "Japón",
        "genres": [
            "Drama",
            "Cine de autor"
        ],
        "synopsis": "Takumi y su hija pequeña viven en un apacible pueblo boscoso cercano a Tokio, manteniendo un estilo de vida profundamente conectado con los ciclos de la naturaleza. Su tranquilidad se ve amenazada cuando una empresa de Tokio planea construir un lujoso camping de caravanas en la zona, un proyecto que alterará el suministro de agua y el equilibrio ecológico del lugar, obligando a los representantes de la corporación a reunirse con los lugareños.",
        "screenings": []
    },
    {
        "id": "el-duque-2020",
        "title": "El duque",
        "originalTitle": "The Duke",
        "poster": "images/el-duque.jpg",
        "director": "Roger Michell",
        "cast": [
            "Jim Broadbent",
            "Helen Mirren",
            "Fionn Whitehead",
            "Anna Maxwell Martin",
            "Matthew Goode"
        ],
        "year": 2020,
        "duration": 96,
        "country": "Reino Unido",
        "genres": [
            "Comedia",
            "Comedia dramática",
            "Basado en hechos reales"
        ],
        "synopsis": "En 1961, Kenton Bunton, un taxista jubilado de 60 años, robó el famoso retrato del duque de Wellington pintado por Goya de la Galería Nacional de Londres. Fue el primer y único robo en la historia de la pinacoteca. Keton envió cartas exigiendo un rescate bajo la condición de que el gobierno invirtiera más dinero en el cuidado de los ancianos y en la gratuidad de la televisión para los pensionistas, desencadenando una insólita y divertida persecución mediática y judicial.",
        "screenings": []
    },
    {
        "id": "carmens-pure-love-1952",
        "title": "Carmen's Pure Love",
        "originalTitle": "Karumen junjō su",
        "poster": "images/carmens-pure-love.jpg",
        "director": "Keisuke Kinoshita",
        "cast": [
            "Hideko Takamine",
            "Hiro Shiomi",
            "Bunjaku Hanabu",
            "Keiji Sada"
        ],
        "year": 1952,
        "duration": 95,
        "country": "Japón",
        "genres": [
            "Comedia",
            "Cine musical",
            "Sátira"
        ],
        "synopsis": "En esta nueva entrega centrada en la excéntrica bailarina Lily Carmen, la trama vuelve a incidir con ironía y ligereza en la fascinación y los malentendidos que provoca la modernidad occidental en la sociedad japonesa tradicional, combinando números musicales, enredos amorosos y una aguda crítica de las costumbres de la época.",
        "screenings": []
    },
    {
        "id": "el-ultimo-1924",
        "title": "El último",
        "originalTitle": "Der letzte Mann",
        "poster": "images/el-ultimo.jpg",
        "director": "F.W. Murnau",
        "cast": [
            "Emil Jannings",
            "Maly Delschaft",
            "Max Hiller"
        ],
        "year": 1924,
        "duration": 91,
        "country": "Alemania",
        "genres": [
            "Drama",
            "Cine mudo",
            "Cine clásico"
        ],
        "synopsis": "Un anciano trabaja como portero en un lujoso hotel y siente un enorme orgullo por su empleo y, sobre todo, por el vistoso uniforme que representa su posición. En el humilde barrio donde vive, sus vecinos lo respetan precisamente por esa apariencia de autoridad y prestigio. Pero cuando sus superiores consideran que ya es demasiado mayor para desempeñar su tarea, lo relegan a trabajar como encargado de los lavabos. Incapaz de admitir su nueva situación ante quienes lo rodean, intenta mantener las apariencias.",
        "screenings": []
    },
    {
        "id": "la-madrastra-1953",
        "title": "La madrastra",
        "originalTitle": "La madrastra",
        "poster": "images/la-madrastra.jpg",
        "director": "Roberto Gavaldón",
        "cast": [
            "Arturo de Córdova",
            "María Elena Marqués",
            "Marga López",
            "Carlos López Moctezuma"
        ],
        "year": 1953,
        "duration": 95,
        "country": "México",
        "genres": [
            "Cine negro",
            "Drama",
            "Thriller"
        ],
        "synopsis": "Un complejo y sombrío relato de pasiones ocultas, celos y tensiones familiares en el que la llegada de una nueva figura materna a un hogar altera por completo la convivencia, desatando una atmósfera opresiva en la que los secretos del pasado y la culpa terminan por aflorar de manera implacable.",
        "screenings": []
    },
    {
        "id": "la-novia-cadáver-2005",
        "title": "La novia cadáver",
        "originalTitle": "Corpse Bride",
        "poster": "images/la-novia-cadaver.jpg",
        "director": "Tim Burton",
        "cast": [
            "Johnny Depp",
            "Helena Bonham Carter",
            "Emily Watson",
            "Tracey Ullman",
            "Paul Whitehouse"
        ],
        "year": 2005,
        "duration": 77,
        "country": "Reino Unido / Estados Unidos",
        "genres": [
            "Animación",
            "Fantasía",
            "Romántico",
            "Musical"
        ],
        "synopsis": "En un lúgubre pueblo de la época victoriana, Victor, un joven tímido e inseguro, ensaya nervioso los votos de su boda con Victoria, la joven de la que está enamorado y con quien sus padres planean casarle por conveniencia social. Al huir al bosque tras equivocarse en el ensayo, coloca por error el anillo de compromiso en una rama que resulta ser el dedo esquelético de Emily, una novia asesinada en su noche de bodas. Victor es arrastrado de repente al inframundo, un reino lleno de color y alegría macabra, donde se verá atrapado entre dos mundos.",
        "screenings": []
    },
    {
        "id": "the-rocky-horror-picture-show-1975",
        "title": "The Rocky Horror Picture Show",
        "originalTitle": "The Rocky Horror Picture Show",
        "poster": "images/the-rocky-horror-picture-show.jpg",
        "director": "Jim Sharman",
        "cast": [
            "Tim Curry",
            "Susan Sarandon",
            "Barry Bostwick",
            "Richard O'Brien",
            "Meat Loaf",
            "Patricia Quinn"
        ],
        "year": 1975,
        "duration": 100,
        "country": "Reino Unido / Estados Unidos",
        "genres": [
            "Musical",
            "Comedia",
            "Ciencia ficción",
            "Cine de culto"
        ],
        "synopsis": "Una formal y recién comprometida pareja de jóvenes americanos, Brad y Janet, sufre una avería en su coche durante una tormenta nocturna. Buscando ayuda, llegan a un lúgubre y aislado castillo habitado por el excéntrico y seductor científico alienígena Dr. Frank-N-Furter. Allí se celebra una convención científica anual donde el doctor está a punto de dar vida a su última creación: un hombre musculoso y rubio llamado Rocky. La noche se convertirá en un viaje salvaje, liberador y lleno de excesos musicales que cambiará sus vidas para siempre.",
        "screenings": [
            {
                "cinema": "Cines Embajadores",
                "date": "2026-12-13",
                "time": "20:30",
                "version": "Embajadores Río"
            },
            {
                "cinema": "Cines Embajadores",
                "date": "2026-12-14",
                "time": "20:30",
                "version": "Embajadores Río"
            }
        ]
    },
    {
        "id": "amenaza-en-la-sombra-1973",
        "title": "Amenaza en la sombra",
        "originalTitle": "Don't Look Now",
        "poster": "images/amenaza-en-la-sombra.jpg",
        "director": "Nicolas Roeg",
        "cast": [
            "Donald Sutherland",
            "Julie Christie",
            "Hilary Mason",
            "Clelia Matania",
            "Massimo Serato"
        ],
        "year": 1973,
        "duration": 110,
        "country": "Reino Unido / Italia",
        "genres": [
            "Terror",
            "Thriller psicológico",
            "Drama"
        ],
        "synopsis": "Aún lidiando con la trágica muerte accidental de su hija pequeña, un matrimonio viaja a Venecia debido a un encargo de restauración arquitectónica. Allí conocen a dos hermanas ancianas, una de las cuales es ciega y asegura poseer facultades psíquicas, afirmando ver a la niña fallecida y advirtiéndoles de un peligro inminente. A medida que el marido comienza a experimentar extrañas visiones por los canales de la ciudad, la atmósfera se vuelve cada vez más opresiva y desasosegante.",
        "screenings": []
    },
    {
        "id": "el-otro-1972",
        "title": "El otro",
        "originalTitle": "The Other",
        "poster": "images/el-otro.jpg",
        "director": "Robert Mulligan",
        "cast": [
            "Uta Hagen",
            "Diana Muldaur",
            "Chris Ury",
            "Norma Connolly",
            "Martin Brandt"
        ],
        "year": 1972,
        "duration": 100,
        "country": "Estados Unidos",
        "genres": [
            "Terror",
            "Thriller psicológico",
            "Drama"
        ],
        "synopsis": "En una granja rural de Connecticut durante la década de 1930, dos hermanos gemelos de doce años, Niles y Holland, comparten una complicidad extrema y un mundo de juegos secretos enseñados por su abuela. Sin embargo, tras una serie de trágicos y extraños accidentes que comienzan a golpear a su entorno familiar, la inquietante sospecha de que uno de los hermanos oculta una naturaleza profundamente macabra empieza a tomar forma.",
        "screenings": []
    },
    {
        "id": "bride-of-re-animator-1990",
        "title": "Re-Animator II",
        "originalTitle": "Bride of Re-Animator",
        "poster": "images/bride-of-re-animator.jpg",
        "director": "Brian Yuzna",
        "cast": [
            "Jeffrey Combs",
            "Bruce Abbott",
            "Claude Earl Jones",
            "Fabiana Udenio",
            "David Gale"
        ],
        "year": 1990,
        "duration": 96,
        "country": "Estados Unidos",
        "genres": [
            "Terror",
            "Comedia negra",
            "Ciencia ficción",
            "Cine de culto"
        ],
        "synopsis": "Varios años después de los truculentos sucesos en la universidad Miskatonic, los doctores Herbert West y Dan Cain continúan con sus experimentos clandestinos sobre la reanimación celular, perfeccionando un suero capaz de crear vida a partir de trozos de cadáveres. Obsesionado con el reto supremo de construir una mujer perfecta utilizando partes de diferentes cuerpos, West desatará de nuevo una caótica y sangrienta pesadilla repleta de humor negro y efectos prácticos memorables.",
        "screenings": []
    },
    {
        "id": "la-ultima-casa-a-la-izquierda-1972",
        "title": "La última casa a la izquierda",
        "originalTitle": "The Last House on the Left",
        "poster": "images/la-ultima-casa-a-la-izquierda.jpg",
        "director": "Wes Craven",
        "cast": [
            "David Hess",
            "Lucy Grantham",
            "Sandra Cassel",
            "Fred Lincoln",
            "Jeramie Rain"
        ],
        "year": 1972,
        "duration": 84,
        "country": "Estados Unidos",
        "genres": [
            "Terror",
            "Thriller",
            "Cine de culto"
        ],
        "synopsis": "Dos jóvenes adolescentes viajan a la ciudad para asistir a un concierto de rock. En el camino, son secuestradas, retenidas y brutalmente agredidas en un bosque cercano por una banda de sádicos fugitivos liderada por un despiadado criminal. Cuando los delincuentes buscan refugio por casualidad en la casa de los padres de una de las jóvenes, se desatará una noche de venganza implacable y sin retorno.",
        "screenings": []
    },
    {
        "id": "el-vampiro-de-la-noche-1972",
        "title": "El vampiro de la noche",
        "originalTitle": "The Night Stalker",
        "poster": "images/el-vampiro-de-la-noche.jpg",
        "director": "John Llewellyn Moxey",
        "cast": [
            "Darren McGavin",
            "Carol Lynley",
            "Simon Oakland",
            "Ralph Meeker",
            "Claude Akins"
        ],
        "year": 1972,
        "duration": 74,
        "country": "Estados Unidos",
        "genres": [
            "Terror",
            "Thriller",
            "Ciencia ficción",
            "Cine de culto"
        ],
        "synopsis": "Carl Kolchak es un cínico y astuto periodista de investigación en Las Vegas que comienza a seguir una serie de extraños y brutales asesinatos en los que las víctimas aparecen completamente desangradas. Mientras la policía y las autoridades locales intentan ocultar la verdad y restarle importancia al asunto para no dañar el turismo de la ciudad, Kolchak se adentra en una investigación clandestina que le llevará a una aterradora conclusión: el asesino es, irremediablemente, un vampiro real.",
        "screenings": []
    },
    {
        "id": "rojo-oscuro-1975",
        "title": "Rojo oscuro",
        "originalTitle": "Profondo rosso",
        "poster": "images/rojo-oscuro.jpg",
        "director": "Dario Argento",
        "cast": [
            "David Hemmings",
            "Daria Nicolodi",
            "Gabriele Lavia",
            "Macha Méril",
            "Glauco Mauri"
        ],
        "year": 1975,
        "duration": 126,
        "country": "Italia",
        "genres": [
            "Giallo",
            "Terror",
            "Thriller",
            "Cine de culto"
        ],
        "synopsis": "Marcus Daly, un pianista británico afincado en Turín, presencia de manera casual desde la calle el brutal asesinato de una célebre médica y parapsicóloga en su propio apartamento. Movido por la intriga, Marcus decide unirse a una aguda y persistente periodista para investigar los crímenes por su cuenta. A medida que examinan las pistas y se adentran en un laberinto de indicios macabros y decorados perturbadores, se darán cuenta de que el asesino está siempre un paso por delante, dispuesto a eliminar a cualquiera que se acerque a descubrir su verdadera identidad.",
        "screenings": []
    },
    {
        "id": "los-crazies-1972",
        "title": "Los Crazies",
        "originalTitle": "The Crazies",
        "poster": "images/los-crazies.jpg",
        "director": "George A. Romero",
        "cast": [
            "Lane Carroll",
            "Will Macmillan",
            "Harold Wayne Jones",
            "Lynn Lowry",
            "Richard France"
        ],
        "year": 1972,
        "duration": 103,
        "country": "Estados Unidos",
        "genres": [
            "Terror",
            "Ciencia ficción",
            "Thriller",
            "Cine de culto"
        ],
        "synopsis": "Un avión militar que transporta un arma bacteriológica secreta y altamente letal —un virus experimental conocido como 'la cruz' que provoca locura homicida y una muerte cerebral fulminante— se estrella por accidente en las inmediaciones de un pequeño pueblo rural en Pensilvania. El virus contamina rápidamente el suministro de agua potable de la comunidad. Para contener la epidemia, el ejército de los Estados Unidos interviene imponiendo una brutal ley marcial, desatando el pánico, el aislamiento y un enfrentamiento desesperado entre los ciudadanos y los soldados.",
        "screenings": []
    },
    {
        "id": "mariposas-negras-2024",
        "title": "Mariposas negras",
        "originalTitle": "Mariposas negras",
        "poster": "images/mariposas-negras.jpg",
        "director": "David Baute",
        "cast": [
            "Iratxe Gómez",
            "Marta Tur"
        ],
        "year": 2024,
        "duration": 78,
        "country": "España / Panamá",
        "genres": [
            "Animación",
            "Drama",
            "Cine social",
            "Documental animado"
        ],
        "synopsis": "A través de las vivencias de tres mujeres en distintos puntos críticos del planeta, la película retrata la cruda realidad del cambio climático no como una amenaza lejana, sino como una devastadora urgencia que obliga a millones de personas a abandonar sus hogares. Desde una África asolada por la desertificación que empuja a una joven a cruzar fronteras, hasta el Caribe azotado por huracanes extremos o las islas del Pacífico devoradas por la crecida del mar, el filme explora la resistencia, la pérdida y la dignidad de las mujeres migrantes climáticas.",
        "screenings": []
    },
    {
        "id": "el-limpiabotas-1946",
        "title": "El limpiabotas",
        "originalTitle": "Sciuscià",
        "poster": "images/el-limpiabotas.jpg",
        "director": "Vittorio De Sica",
        "cast": [
            "Franco Interlenghi",
            "Rinaldo Smordoni",
            "Annio Campo",
            "Bruno Ortensi"
        ],
        "year": 1946,
        "duration": 93,
        "country": "Italia",
        "genres": [
            "Drama",
            "Neorrealismo",
            "Cine clásico"
        ],
        "synopsis": "En la Roma arrasada y empobrecida de la posguerra, dos jóvenes amigos que trabajan como limpiabotas callejeros, Giuseppe y Pasquale, sueñan con comprarse un caballo blanco. Para conseguir el dinero rápido, se ven envueltos de manera inocente en un pequeño chanchullo de estafa. Tras ser descubiertos por la policía, son arrestados y encerrados en un reformatorio juvenil, un entorno opresivo y corrupto que pondrá a prueba su amistad y destruirá poco a poco su inocencia.",
        "screenings": []
    },
    {
        "id": "rec-2007",
        "title": "[REC]",
        "originalTitle": "[REC]",
        "poster": "images/rec.jpg",
        "director": "Jaume Balagueró, Paco Plaza",
        "cast": [
            "Manuela Velasco",
            "Ferrán Terraza",
            "Jorge Yamam Serrano",
            "Pablo Rosso",
            "David Vert"
        ],
        "year": 2007,
        "duration": 78,
        "country": "España",
        "genres": [
            "Terror",
            "Falso documental",
            "Zombies",
            "Cine de culto"
        ],
        "synopsis": "Ángela es una joven reportera de una televisión local que, junto a su camarógrafo, cubre el turno nocturno de los bomberos. Cuando reciben la llamada de una anciana encerrada en su apartamento en un edificio del centro de Barcelona, acuden al lugar junto a los bomberos y dos policías. Una vez dentro, descubren que la mujer ha enloquecido de forma rabiosa y violenta. Las autoridades sanitarias bloquean y ponen en cuarentena el edificio de forma imprevista, sin dejar salir a nadie y atrapando a los vecinos y al equipo de televisión con una creciente y sanguinaria amenaza infectada.",
        "screenings": []
    },
    {
        "id": "it-follows-2014",
        "title": "It Follows",
        "originalTitle": "It Follows",
        "poster": "images/it-follows.jpg",
        "director": "David Robert Mitchell",
        "cast": [
            "Maika Monroe",
            "Keir Gilchrist",
            "Daniel Zovatto",
            "Jake Weary",
            "Olivia Luccardi"
        ],
        "year": 2014,
        "duration": 100,
        "country": "Estados Unidos",
        "genres": [
            "Terror",
            "Thriller",
            "Cine independiente",
            "Cine de culto"
        ],
        "synopsis": "Para Jay, una joven de 19 años, el otoño debería consistir en chicos, clases y salidas con sus amigos. Sin embargo, tras un aparente encuentro sexual inocente con su nuevo ligue, la situación cambia de forma radical. Comienza a experimentar visiones inquietantes y la sensación constante de que alguien, o algo, la persigue implacablemente paso a paso. Una presencia invisible pero letal que solo ella puede ver y que se desplaza hacia su objetivo a ritmo humano; si la alcanza, su vida llegará a su fin.",
        "screenings": []
    },
    {
        "id": "hereditary-2018",
        "title": "Hereditary",
        "originalTitle": "Hereditary",
        "poster": "images/hereditary.jpg",
        "director": "Ari Aster",
        "cast": [
            "Toni Collette",
            "Alex Wolff",
            "Milly Shapiro",
            "Ann Dowd",
            "Gabriel Byrne"
        ],
        "year": 2018,
        "duration": 127,
        "country": "Estados Unidos",
        "genres": [
            "Terror",
            "Drama",
            "Thriller psicológico",
            "Cine de culto"
        ],
        "synopsis": "Tras la muerte de la matriarca de la familia Graham, su hija y su familia comienzan a desentrañar una serie de secretos terroríficos y oscuros sobre su ascendencia. A medida que descubren una herencia maldita y siniestra, una presencia maligna y opresiva empieza a consumir sus vidas, arrastrándolos a una espiral de dolor, locura y tragedia sobrenatural de la que es imposible escapar.",
        "screenings": []
    },
    {
        "id": "napoleon-en-el-nombre-del-arte-2021",
        "title": "Napoleón: en el nombre del arte",
        "originalTitle": "Napoleone. In nome dell'arte",
        "poster": "images/napoleon-en-el-nombre-del-arte.jpg",
        "director": "Giovanni Piscaglia",
        "cast": [
            "Jeremy Irons"
        ],
        "year": 2021,
        "duration": 100,
        "country": "Italia",
        "genres": [
            "Documental",
            "Arte",
            "Historia"
        ],
        "synopsis": "A través de una cuidada mirada guiada por el actor Jeremy Irons, el documental explora la ambivalente relación de Napoleón Bonaparte con el arte y la cultura. Desde el expolio sistemático de obras maestras en toda Europa hasta la modernización de los grandes museos como el Louvre y la transformación urbanística de capitales como Milán y París, la película analiza cómo el emperador utilizó la estética, el neoclásico y el mecenazgo como un instrumento político definitivo de poder y propaganda.",
        "screenings": []
    },
    {
        "id": "frontera-2025",
        "title": "Frontera",
        "originalTitle": "Frontera",
        "poster": "images/frontera.jpg",
        "director": "Judith Colell",
        "cast": [
            "Miki Esparbé",
            "Bruna Cusí",
            "Asier Etxeandia",
            "María Rodríguez Soto",
            "Jordi Sánchez",
            "Kevin Janssens",
            "Joren Seldeslachts"
        ],
        "year": 2025,
        "duration": 101,
        "country": "España",
        "genres": [
            "Drama",
            "Histórico"
        ],
        "synopsis": "Un sobrecogedor relato dramático dirigido por Judith Colell que explora las complejas barreras físicas, emocionales y sociales que condicionan la vida de sus protagonistas, poniendo de relieve los conflictos humanos en situaciones límite marcadas por la incertidumbre, la memoria histórica y la búsqueda de horizontes de libertad.",
        "screenings": []
    },
    {
        "id": "la-buena-hija-2025",
        "title": "La buena hija",
        "originalTitle": "La buena hija",
        "poster": "images/la-buena-hija.jpg",
        "director": "Júlia de Paz Solvas",
        "cast": [
            "Kiara Arancibia",
            "Janet Novás",
            "Julián Villagrán",
            "Petra Martínez"
        ],
        "year": 2025,
        "duration": 101,
        "country": "España",
        "genres": [
            "Drama"
        ],
        "synopsis": "Mientras trata de adaptarse a su nueva situación tras la separación de sus padres, Carmela anhela pasar más tiempo en casa de su padre, un artista plástico a quien admira e idolatra. Sin embargo, la sombra de este llevará a las tres generaciones de mujeres de la familia a enfrentarse a su pasado ya decidir el futuro que realmente merecen.",
        "screenings": []
    },
    {
        "id": "pioneras-solo-querian-jugar-2026",
        "title": "Pioneras: Solo querían jugar",
        "originalTitle": "Pioneras: Solo querían jugar",
        "poster": "images/pioneras-solo-querian-jugar.jpg",
        "director": "Marta Díaz de Lope Díaz",
        "cast": [],
        "year": 2026,
        "duration": 95,
        "country": "España",
        "genres": [
            "Documental",
            "Cine social",
            "Deporte"
        ],
        "synopsis": "Un emocionante recorrido documental que rescata la historia de las primeras mujeres que, desafiando los prejuicios, las prohibiciones y la censura de principios de los años setenta en España, se atrevieron a romper barreras para jugar al fútbol y abrir el camino al deporte femenino en el país.",
        "screenings": []
    },
    {
        "id": "corredora-2026",
        "title": "Corredora",
        "originalTitle": "Corredora",
        "poster": "images/corredora.jpg",
        "director": "Laura García Alonso",
        "cast": [
            "Alba Sáez",
            "Marina Salas",
            "Àlex Brendemühl"
        ],
        "year": 2026,
        "duration": 96,
        "country": "España",
        "genres": [
            "Drama",
            "Cine social"
        ],
        "synopsis": "Cris, una corredora de élite, sufre un brote psicótico que la obliga a alejarse de la alta competición. Ante la incomprensión y la incapacidad de su entorno para saber cómo ayudarla, su hermana Natàlia se convierte en su refugio principal para aprender a aceptar su condición y redefinir por completo su ritmo de vida.",
        "screenings": []
    },
    {
        "id": "despues-de-kim-2026",
        "title": "Después de Kim",
        "originalTitle": "Después de Kim",
        "poster": "images/despues-de-kim.jpg",
        "director": "Ángeles González-Sinde",
        "cast": [
            "Adriana Ozores",
            "Darío Grandinetti",
            "Christina Rosenvinge",
            "Gloria March"
        ],
        "year": 2026,
        "duration": 107,
        "country": "España",
        "genres": [
            "Drama",
            "Thriller",
            "Crimen"
        ],
        "synopsis": "Juan y Gloria, un matrimonio divorciado y completamente distanciado desde hace veinte años, se ven obligados a viajar a España al recibir la trágica noticia de que su hija Kim ha aparecido muerta. A su llegada, descubren un giro inesperado: su hija ha dejado un hijo, su nieto, que se encuentra en paradero desconocido. Decididos a encontrarlo, emprenderán un camino conjunto que pondrá a prueba sus viejos reproches y el dolor del pasado.",
        "screenings": []
    },
    {
        "id": "viva-2026",
        "title": "Viva",
        "originalTitle": "Viva",
        "poster": "images/viva.jpg",
        "director": "Aina Clotet",
        "cast": [
            "Aina Clotet",
            "Marc Soler",
            "Naby Dakhli",
            "Lloll Bertran",
            "Guillermo Toledo"
        ],
        "year": 2026,
        "duration": 112,
        "country": "España",
        "genres": [
            "Comedia dramática",
            "Drama",
            "Romance"
        ],
        "synopsis": "En una sociedad marcada por la sequía extrema y el pulso de los nuevos tiempos, Nora, una mujer de poco más de cuarenta años, acaba de superar un cáncer de mama. Tras esa experiencia límite, siente una urgencia vital y feroz por vivir intensamente. Dividida entre la estabilidad de su relación de toda la vida y la irrupción inesperada de un joven que despierta en ella una nueva pulsión de deseo, Nora emprenderá un viaje emocional hacia la libertad.",
        "screenings": []
    },
    {
        "id": "cada-dia-nace-un-listo-2026",
        "title": "Cada día nace un listo",
        "originalTitle": "Cada día nace un listo",
        "poster": "images/cada-dia-nace-un-listo.jpg",
        "director": "Arantxa Echevarría",
        "cast": [
            "Hugo Silva",
            "Susi Sánchez",
            "Dafne Fernández",
            "Jaime Olías",
            "Ginés García Millán",
            "Belén Rueda"
        ],
        "year": 2026,
        "duration": 97,
        "country": "España",
        "genres": [
            "Comedia",
            "Thriller satírico",
            "Cine social"
        ],
        "synopsis": "Toni Lomas alcanzó la fama efímera al participar en un exitoso talent show, pero ahora se encuentra arruinado y sin rumbo. Su situación cambia por completo cuando Malena, un amor del pasado, le pone en contacto con Junior, el hijo de un acaudalado empresario, para proponerle un plan: robar un valioso cuadro de la colección familiar, desatando una red de enredos, picaresca y estafas.",
        "screenings": []
    },
    {
        "id": "forastera-2025",
        "title": "Forastera",
        "originalTitle": "Forastera",
        "poster": "images/forastera.jpg",
        "director": "Lucía Aleñar Iglesias",
        "cast": [
            "Zoe Stein",
            "Lluís Homar",
            "Núria Prims",
            "Marta Angelat",
            "Nonni Ardal Hammarström"
        ],
        "year": 2025,
        "duration": 97,
        "country": "España",
        "genres": [
            "Drama",
            "Cine de autor"
        ],
        "synopsis": "Una adolescente pasa el verano en casa de sus abuelos en Mallorca. Las vacaciones se ven alteradas de forma repentina por la muerte de su abuela. Incapaz de procesar el dolor de la pérdida, la joven comienza a vestirse con su ropa y a hacerse pasar por ella, un juego insólito que poco a poco empieza a desdibujar los límites de la realidad y se convierte en una poderosa y fantasmagórica exploración del duelo.",
        "screenings": []
    },
{
        "id": "salen-las-lobas-2026",
        "title": "Salen las lobas",
        "originalTitle": "Salen las lobas",
        "poster": "images/salen-las-lobas.jpg",
        "director": "Claudia Estrada Tarascó",
        "cast": [
            "Valeria Estrada",
            "Houda Marrouch Laamarti",
            "Nessa Badji",
            "Sara Martínez",
            "Rosa Boladeras",
            "Àlex Brendemühl"
        ],
        "year": 2026,
        "duration": 90,
        "country": "España",
        "genres": [
            "Drama",
            "Cine social",
            "Musical"
        ],
        "synopsis": "Luna, una adolescente de quince años, es enviada a un centro de internamiento juvenil tras ser acusada por su padre de malos tratos. Allí conoce a Yanira, Rocío y Melissa, tres internas con las que formará una amistad que cambiará su manera de enfrentarse al mundo. Cuando descubren su talento para la música, las cuatro se embarcan en el sueño de triunfar en un concurso de trap en Barcelona. Juntas, se convertirán en “Las Lobas” y encontrarán una vía de escape y una nueva familia dentro de un sistema que intenta someterlas.",
        "screenings": []
    },
    {
        "id": "mary-anning-y-la-playa-de-los-dinosaurios-2025",
        "title": "Mary Anning y la playa de los dinosaurios",
        "originalTitle": "Mary Anning y la playa de los dinosaurios",
        "poster": "images/mary-anning-y-la-playa-de-los-dinosaurios.jpg",
        "director": "Marcel Barelli",
        "cast": [],
        "year": 2025,
        "duration": 72,
        "country": "Suiza, Bélgica",
        "genres": [
            "Animación",
            "Familiar",
            "Aventura",
            "Biográfico"
        ],
        "synopsis": "A principios del siglo XIX en los acantilados de Lyme Regis, en la costa de Dorset, la joven Mary Anning recorre incansable las playas en busca de 'piedras de rayo' y extraños fósiles marinos junto a su padre. Tras un trágico suceso, Mary continúa explorando por su cuenta la costa, realizando descubrimientos paleontológicos revolucionarios que sacudirán los cimientos de la ciencia y la comunidad científica oficial, dominada por hombres, demostrando que la Tierra esconde un pasado inmenso y fascinante.",
        "screenings": []
    },
    {
        "id": "crossroads-el-viaje-circular-de-boa-mistura-2022",
        "title": "Crossroads. El viaje circular de Boa Mistura",
        "originalTitle": "Crossroads. El viaje circular de Boa Mistura",
        "poster": "images/crossroads-boa-mistura.jpg",
        "director": "Dan Barreri",
        "cast": [
            "Boa Mistura"
        ],
        "year": 2022,
        "duration": 61,
        "country": "España",
        "genres": [
            "Documental",
            "Arte",
            "Cine social"
        ],
        "synopsis": "La periferia de Ciudad del Cabo, Sudáfrica, es el epicentro de un inspirador viaje a través del trabajo de Boa Mistura, colectivo artístico de proyección internacional con raíces en el graffiti y el arte urbano. En el camino, el arte urbano se convierte en el vehículo que conecta las vidas de un vecino de una favela en São Paulo, un joven del slum de Kibera, en Kenia, una indígena mapuche en el norte de Chile, un refugiado sirio y una mujer de una población pesquera de República Dominicana. Estos pequeños encuentros a través de la pintura son la semilla de cambios tanto en los vecinos de las comunidades como en el colectivo.",
        "screenings": []
    },
    {
        "id": "in-the-sentimental-lugo-2026",
        "title": "In the Sentimental Lugo",
        "originalTitle": "In the Sentimental Lugo",
        "poster": "images/in-the-sentimental-lugo.jpg",
        "director": "Lucía Seles",
        "cast": [],
        "year": 2026,
        "duration": 142,
        "country": "Argentina",
        "genres": [
            "Cine de autor",
            "Drama",
            "Independiente"
        ],
        "synopsis": "Un gallego radicado en La Plata regresa a Lugo con su hija después de 27 años, contra viento y marea, en un viaje íntimo y poético marcado por la memoria, los reencuentros y el peso del paso del tiempo.",
        "screenings": []
    },
    {
        "id": "memories-of-murder-2003",
        "title": "Memories of Murder",
        "originalTitle": "Salinui chueok",
        "poster": "images/memories-of-murder.jpg",
        "director": "Bong Joon-ho",
        "cast": [
            "Song Kang-ho",
            "Kim Sang-kyung",
            "Kim Roi-ha",
            "Song Jae-ho",
            "Byun Hee-bong"
        ],
        "year": 2003,
        "duration": 132,
        "country": "Corea del Sur",
        "genres": [
            "Thriller",
            "Crimen",
            "Drama",
            "Cine de culto"
        ],
        "synopsis": "Corea del Sur, 1986. Los cuerpos de dos mujeres jóvenes aparecen violados y asesinados en un paraje rural. Para resolver el caso, que desconcierta a la policía local por completo, se asigna a un detective de la zona junto a un inspector enviado especialmente desde Seúl. Enmarcada en un contexto de tensiones políticas y sociales, la investigación se convierte en una obsesión asfixiante y frustrante ante la ausencia de pistas y métodos científicos avanzados.",
        "screenings": []
    },
    {
        "id": "mysterious-skin-2004",
        "title": "Mysterious Skin",
        "originalTitle": "Mysterious Skin",
        "poster": "images/mysterious-skin.jpg",
        "director": "Gregg Araki",
        "cast": [
            "Joseph Gordon-Levitt",
            "Brady Corbet",
            "Michelle Trachtenberg",
            "Jeff Licon",
            "Mary Lynn Rajskub",
            "Elisabeth Shue"
        ],
        "year": 2004,
        "duration": 105,
        "country": "Estados Unidos",
        "genres": [
            "Drama",
            "Cine independiente",
            "Cine de culto"
        ],
        "synopsis": "A principios de los años ochenta en una pequeña ciudad de Kansas, dos niños de ocho años sufren un misterioso episodio de amnesia de cinco horas tras un supresor encuentro con su entrenador de béisbol. Una década más tarde, ya en la adolescencia, sus caminos divergen radicalmente: Brian se ha convertido en un joven solitario obsesionado con abducciones alienígenas, mientras que Neil sobrevive en Nueva York dedicándose a la prostitución masculina y arrastrando un doloroso vacío. Cuando sus vidas vuelven a cruzarse, saldrá a la luz una terrible y oscura verdad sobre su pasado común.",
        "screenings": [
            {
                "cinema": "Cines Embajadores",
                "date": "2026-12-15",
                "time": "22:30"
            }
        ]
    },
    {
        "id": "portrait-dune-jeune-fille-1994",
        "title": "Portrait d'une jeune fille de la fin des annees 60 à Bruxelles",
        "originalTitle": "Portrait d'une jeune fille de la fin des annees 60 à Bruxelles",
        "poster": "images/portrait-dune-jeune-fille.jpg",
        "director": "Chantal Akerman",
        "cast": [
            "Circé Lethem",
            "Julien Rassam",
            "Joëlle Marlier",
            "Cynthia Rodberg"
        ],
        "year": 1994,
        "duration": 61,
        "country": "Francia",
        "genres": [
            "Drama",
            "Cine de autor",
            "Cine independiente"
        ],
        "synopsis": "Michèle es una adolescente que decide saltarse las clases en Bruselas. En su deambular por la ciudad, conoce a Paul, un joven desertor con el que experimenta un fugaz romance. A través de una mirada íntima, urbana y profundamente personal, la película retrata la confusión de los deseos, la juventud y el discurrir de los sentimientos en vísperas del Mayo del 68.",
        "screenings": []
    },
    {
        "id": "news-from-home-1977",
        "title": "News from Home",
        "originalTitle": "News from Home",
        "poster": "images/news-from-home.jpg",
        "director": "Chantal Akerman",
        "cast": [],
        "year": 1977,
        "duration": 89,
        "country": "Bélgica, Francia",
        "genres": [
            "Documental",
            "Cine experimental",
            "Cine de autor"
        ],
        "synopsis": "A través de largos y estáticos planos fijos de las calles, el metro y las entrañas de Nueva York a mediados de los años setenta, la propia Chantal Akerman lee en voz alta las cartas que su madre le escribía religiosamente desde Bruselas, en las que combinaba noticias familiares cotidianas con la constante súplica de recibir noticias de su hija.",
        "screenings": []
    },
    {
        "id": "alice-carino-2022",
        "title": "Alice, cariño",
        "originalTitle": "Alice, Darling",
        "poster": "images/alice-carino.jpg",
        "director": "Mary Nighy",
        "cast": [
            "Anna Kendrick",
            "Wunmi Mosaku",
            "Kaniehtiio Horn",
            "Charlie Carrick"
        ],
        "year": 2022,
        "duration": 89,
        "country": "Canadá, Estados Unidos",
        "genres": [
            "Drama",
            "Thriller psicológico",
            "Cine social"
        ],
        "synopsis": "Alice se encuentra atrapada en una relación de maltrato psicológico con su novio, Simon. Durante unas vacaciones planeadas con sus dos mejores amigas, intenta desconectar y empezar a romper la fuerte dependencia emocional que su pareja ejerce sobre ella. Sin embargo, la situación se tensa cuando Simon aparece por sorpresa en el lugar, obligando a Alice a enfrentarse a la realidad de su situación.",
        "screenings": []
    },
    {
        "id": "la-esfinge-1981",
        "title": "La esfinge",
        "originalTitle": "Sphinx",
        "poster": "images/la-esfinge.jpg",
        "director": "Franklin J. Schaffner",
        "cast": [
            "Lesley-Anne Down",
            "Frank Langella",
            "Maurice Ronet",
            "John Gielgud",
            "Vicente Gil"
        ],
        "year": 1981,
        "duration": 118,
        "country": "Estados Unidos",
        "genres": [
            "Aventura",
            "Misterio",
            "Cine de culto"
        ],
        "synopsis": "Erica Baron, una joven e intrépida egiptóloga estadounidense, viaja a El Cairo para estudiar la misteriosa tumba intacta del faraón Seti I. Sin embargo, su fascinación por el descubrimiento se convierte en una pesadilla cuando las personas a su alrededor comienzan a ser asesinadas de forma violenta y se ve envuelta en una red clandestina de contrabando de antigüedades y oscuras maldiciones milenarias.",
        "screenings": []
    },
    {
        "id": "coma-1978",
        "title": "Coma",
        "originalTitle": "Coma",
        "poster": "images/coma-1978.jpg",
        "director": "Michael Crichton",
        "cast": [
            "Geneviève Bujold",
            "Michael Douglas",
            "Richard Widmark",
            "Rip Torn",
            "Elizabeth Ashley"
        ],
        "year": 1978,
        "duration": 113,
        "country": "Estados Unidos",
        "genres": [
            "Thriller",
            "Cine de culto",
            "Suspense"
        ],
        "synopsis": "Susan Wheeler, una brillante doctora residente en un hospital de Boston, comienza a notar una estadística alarmante y sospechosa: un número inusualmente alto de pacientes jóvenes y sanos caen en un estado de coma irreversible durante intervenciones quirúrgicas rutinarias debido a fallos inexplicables en el suministro de gas. Cuando Susan decide investigar por su cuenta, descubre una siniestra conspiración médica que pone su propia vida en peligro.",
        "screenings": []
    },
    {
        "id": "el-fantasma-de-la-opera-1989",
        "title": "El fantasma de la ópera",
        "originalTitle": "The Phantom of the Opera",
        "poster": "images/el-fantasma-de-la-opera-1989.jpg",
        "director": "Dwight H. Little",
        "cast": [
            "Robert Englund",
            "Jill Schoelen",
            "Alex Hyde-White",
            "Bill Nighy",
            "Stephanie Lawrence"
        ],
        "year": 1989,
        "duration": 93,
        "country": "Estados Unidos, Hungría",
        "genres": [
            "Terror",
            "Cine de culto",
            "Thriller"
        ],
        "synopsis": "Una joven y ambiciosa estudiante de música en el Londres actual descubre en los sótanos de la Ópera un manuscrito perdido compuesto por un autor desconocido. Al interpretarlo, viaja en el tiempo hasta el París del siglo XIX, donde se encuentra cara a cara con el mismísimo Fantasma de la Ópera, un sádico compositor que hizo un pacto con el diablo y que está dispuesto a desatar una sangrienta carnicería para que ella cante sus canciones.",
        "screenings": []
    },
    {
        "id": "ghost-ship-2002",
        "title": "Ghost Ship. Barco fantasma",
        "originalTitle": "Ghost Ship",
        "poster": "images/ghost-ship.jpg",
        "director": "Steve Beck",
        "cast": [
            "Gabriel Byrne",
            "Julianna Margulies",
            "Ron Eldard",
            "Desmond Harrington",
            "Isaiah Washington",
            "Karl Urban"
        ],
        "year": 2002,
        "duration": 91,
        "country": "Estados Unidos, Australia",
        "genres": [
            "Terror",
            "Sobrenatural",
            "Cine de culto"
        ],
        "synopsis": "Un equipo de rescate marítimo especializado localiza en medio del mar de Bering un transatlántico italiano de lujo, el Antonia Graza, que llevaba desaparecido y dado por perdido desde hacía más de cuarenta años. Sin embargo, al subir a bordo para saquearlo y remolcarlo hasta la costa, la tripulación descubre que el buque está maldito y habitado por fuerzas sobrenaturales vengativas y los oscuros espíritus de los pasajeros masacrados en el pasado.",
        "screenings": []
    },
    {
        "id": "la-lavadora-asesina-1993",
        "title": "La lavadora asesina",
        "originalTitle": "The Mangler",
        "poster": "images/la-lavadora-asesina.jpg",
        "director": "Tobe Hooper",
        "cast": [
            "Robert Englund",
            "Ted Levine",
            "Daniel Matmor",
            "Vanessa Pike",
            "Jeremy Crutchley"
        ],
        "year": 1993,
        "duration": 106,
        "country": "Estados Unidos, Sudáfrica, Reino Unido",
        "genres": [
            "Terror",
            "Comedia negra",
            "Cine de culto"
        ],
        "synopsis": "En una aparente y gris tintorería industrial de un pueblo, una gigantesca y vetusta máquina dobladora y lavadora industrial cobra vida propia tras sufrir un accidente impregnado de fluidos y un pacto oscuro. Cuando los trabajadores empiezan a ser triturados y devorados de forma macabra por el aparato, un policía local y un experto en ocultismo unirán fuerzas para detener a la sanguinaria máquina antes de que desate una masacre total.",
        "screenings": []
    },
    {
        "id": "jack-el-destripador-1944",
        "title": "Jack, el destripador",
        "originalTitle": "The Lodger",
        "poster": "images/jack-el-destripador-1944.jpg",
        "director": "John Brahm",
        "cast": [
            "Laird Cregar",
            "Merle Oberon",
            "George Sanders",
            "Sir Cedric Hardwicke",
            "Sara Allgood"
        ],
        "year": 1944,
        "duration": 84,
        "country": "Estados Unidos",
        "genres": [
            "Cine negro",
            "Thriller psicológico",
            "Clásico"
        ],
        "synopsis": "En el Londres victoriano de finales del siglo XIX, un brutal asesino en serie conocido como Jack el Destripador aterroriza las nieblosas calles masacrando a jóvenes actrices. En medio de este clima de pánico, un misterioso y excéntrico caballero llamado Sr. Slade alquila una habitación en la casa de un matrimonio anciano. A medida que los crímenes continúan y Slade muestra una conducta cada vez más extraña y nocturna, la propietaria y un inspector de policía empiezan a sospechar que el inquilino oculta una macabra identidad.",
        "screenings": []
    },
    {
        "id": "el-fantasma-de-la-opera-1925",
        "title": "El fantasma de la ópera",
        "originalTitle": "The Phantom of the Opera",
        "poster": "images/el-fantasma-de-la-opera-1925.jpg",
        "director": "Rupert Julian",
        "cast": [
            "Lon Chaney",
            "Mary Philbin",
            "Norman Kerry",
            "Gibson Gowland"
        ],
        "year": 1925,
        "duration": 106,
        "country": "Estados Unidos",
        "genres": [
            "Cine mudo",
            "Cine de terror",
            "Clásico"
        ],
        "synopsis": "En los sótanos de la Ópera de París vive oculto el misterioso Erik, un hombre con el rostro desfigurado y una voz de ángel que está obsesionado con la joven soprano Christine Daaé, a la que promete convertir en la estrella de la compañía mediante métodos aterradores y despiadados.",
        "screenings": []
    },
    {
        "id": "munch-y-sus-criaturas-fantasticas-2023",
        "title": "Munch y sus criaturas fantásticas",
        "originalTitle": "Munch: Love, Ghosts, and Lady Vampires",
        "poster": "images/munch-y-sus-criaturas-fantasticas.jpg",
        "director": "Michele Mally",
        "cast": [],
        "year": 2023,
        "duration": 90,
        "country": "Italia",
        "genres": [
            "Documental",
            "Arte",
            "Cine biográfico"
        ],
        "synopsis": "Un recorrido fascinante a través de la vida, el genio y los rincones más oscuros de la mente de Edvard Munch, analizando las criaturas fantásticas, los fantasmas y las musas que poblaron sus icónicas obras y marcaron un antes y un después en la historia del arte moderno.",
        "screenings": []
    },
    {
        "id": "deux-femmes-en-or-2025",
        "title": "Deux femmes en or",
        "originalTitle": "Deux femmes en or",
        "poster": "images/deux-femmes-en-or.jpg",
        "director": "Chloé Robichaud",
        "cast": [
            "Karine Gonthier-Hyndman",
            "Laurence Leboeuf",
            "Mani Soleymanlou",
            "Félix Moati",
            "Sophie Nélisse"
        ],
        "year": 2025,
        "duration": 100,
        "country": "Canadá",
        "genres": [
            "Comedia dramática",
            "Cine independiente"
        ],
        "synopsis": "Violette y Florence ya no logran comprender lo que les está sucediendo. Ambas vecinas están atormentadas por una sensación de fracaso: a pesar de tener carreras profesionales exitosas y familias consolidadas, no son felices. ¿Y si la felicidad consistiera en rebelarse contra una sociedad rígida, obsesionada con el rendimiento, eligiendo a veces la satisfacción inmediata en lugar del éxito, y la libertad en lugar de hacer siempre lo correcto? En un mundo donde divertirse está muy lejos de ocupar los primeros puestos en la lista de prioridades, vivir una aventura con el repartidor puede convertirse en un acto revolucionario. Para Violette y Florence, es ese soplo de aire fresco que tanto tiempo llevaban esperando.",
        "screenings": []
    },
    {
        "id": "the-pupil-2025",
        "title": "The Pupil",
        "originalTitle": "De Pupil",
        "poster": "images/the-pupil.jpg",
        "director": "Karin Junger",
        "cast": [
            "Bart de Wilde",
            "Gijs Naber",
            "Hadewych Minis",
            "Marcel Hensema",
            "Joost Meuwsen"
        ],
        "year": 2025,
        "duration": 105,
        "country": "Países Bajos, Bélgica",
        "genres": [
            "Drama",
            "Cine social"
        ],
        "synopsis": "A medida que la línea que separa la mentoría de la manipulación empieza a desdibujarse, Daan, de 12 años, se enfrenta al desafío más aterrador de su joven vida: distinguir el afecto de su entrenador de fútbol del abuso.",
        "screenings": []
    },
    {
        "id": "the-last-resort-2025",
        "title": "The Last Resort",
        "originalTitle": "Paradis",
        "poster": "images/the-last-resort.jpg",
        "director": "Maria Sødahl",
        "cast": [
            "Esben Smed",
            "Danica Curcic",
            "Sif Lucca Gersby",
            "Chili Olivia Jensen",
            "Aziz Çapkurt",
            "Antonio Estrada",
            "Claes Ljungmark",
            "Rosa Nicolas"
        ],
        "year": 2025,
        "duration": 100,
        "country": "Dinamarca",
        "genres": [
            "Drama",
            "Thriller psicológico"
        ],
        "synopsis": "Mikkel y Louise se van de merecidas vacaciones con todo incluido junto a sus dos hijas. Pero la realidad da un giro inesperado cuando, accidentalmente, atropellan con su coche a un hombre. Cuando este aparece más tarde en el hotel y les pide ayuda, deciden echarle una mano. Sin embargo, a medida que se involucran en la situación, sus buenas intenciones y sus valores se ponen a prueba, y pronto se ven obligados a enfrentarse a preguntas fundamentales: ¿Qué significa realmente ser una buena persona y hasta dónde estamos dispuestos a llegar para ayudar a alguien que lo necesita?",
        "screenings": []
    },
    {
        "id": "the-girls-from-above-2025",
        "title": "The Girls From Above",
        "originalTitle": "Les filles du ciel",
        "poster": "images/the-girls-from-above.jpg",
        "director": "Bérangère McNeese",
        "cast": [
            "Héloïse Volle",
            "Shirel Nataf",
            "Yowa-Angélys Tshikaya",
            "Mona Berard"
        ],
        "year": 2025,
        "duration": 96,
        "country": "Bélgica, Francia",
        "genres": [
            "Drama",
            "Cine independiente"
        ],
        "synopsis": "Héloïse no tiene adónde ir. Conoce a Mallorie, quien le ofrece quedarse en el piso que comparte con otras dos jóvenes. Allí, Héloïse encuentra un nuevo hogar y una nueva familia. Pero las heridas del pasado amenazan el frágil equilibrio entre estas mujeres que, en apariencia, parecen tan fuertes.",
        "screenings": []
    },
    {
        "id": "vidas-en-la-orilla-2025",
        "title": "Vidas en la orilla",
        "originalTitle": "Vidas en la orilla",
        "poster": "images/vidas-en-la-orilla.jpg",
        "director": "Lucía Gajá",
        "cast": [],
        "year": 2025,
        "duration": 107,
        "country": "México",
        "genres": [
            "Documental",
            "Cine social",
            "Derechos humanos"
        ],
        "synopsis": "A casi 20 años de la cinta Mi vida dentro, la cineasta mexicana Lucía Gajá retoma el caso de Rosa Estela Olvera Jiménez, una migrante mexicana acusada de asesinar a un menor de edad. A una década y media de distancia, esta secuela muestra la forma en la que tanto los familiares de Rosa como distintos colectivos sociales lograron regresarle la libertad que se le arrebató injustamente.",
        "screenings": []
    },
    {
        "id": "jimpa-2025",
        "title": "Jimpa",
        "originalTitle": "Jimpa",
        "poster": "images/jimpa.jpg",
        "director": "Sophie Hyde",
        "cast": [
            "Olivia Colman",
            "John Lithgow",
            "Aud Mason-Hyde",
            "Daniel Henshall",
            "Kate Box"
        ],
        "year": 2025,
        "duration": 113,
        "country": "Australia, Países Bajos, Finlandia",
        "genres": [
            "Drama",
            "Cine familiar",
            "LGTBIQ+"
        ],
        "synopsis": "Hannah lleva a su hije adolescente no binarie, Frances, a Ámsterdam para visitar a su abuelo gay, Jim, conocido cariñosamente como Jimpa. Pero el deseo de Frances de quedarse en el extranjero con Jimpa durante un año obliga a Hannah a reconsiderar sus creencias sobre la crianza de los hijos y a afrontar viejas heridas del pasado.",
        "screenings": []
    },
    {
        "id": "dont-call-me-mama-2025",
        "title": "Don't Call Me Mama",
        "originalTitle": "Se meg",
        "poster": "images/dont-call-me-mama.jpg",
        "director": "Nina Knag",
        "cast": [
            "Pia Tjelta",
            "Tarek Zayat",
            "Kristoffer Joner",
            "Kathrine Thorborg Johansen",
            "Ragnhild Gudbrandsen",
            "Nina Ellen Ødegård",
            "Benjamin Ebbesen",
            "Selma Brattabø"
        ],
        "year": 2025,
        "duration": 105,
        "country": "Noruega",
        "genres": [
            "Drama",
            "Cine independiente"
        ],
        "synopsis": "Una mujer de un pequeño pueblo noruego se encuentra en el dilema más difícil de su vida cuando se enamora de un joven solicitante de asilo e inicia un romance clandestino que acaba teniendo consecuencias devastadoras para ambos. La historia se mueve en las zonas grises entre la ingenuidad y la explotación, el poder y la impotencia, donde la simpatía cambia de un lado a otro constantemente. ",
        "screenings": []
    },
    {
        "id": "postumo-2025",
        "title": "Póstumo",
        "originalTitle": "Póstumo",
        "poster": "images/postumo.jpg",
        "director": "Lucía Carreras",
        "cast": [
            "Diana Sedano",
            "Adrián Ladrón",
            "Diego Jáuregui",
            "Cecilia Cantú"
        ],
        "year": 2025,
        "duration": 101,
        "country": "México",
        "genres": [
            "Drama",
            "Realismo mágico"
        ],
        "synopsis": "Dolores y Luis tienen un encuentro que solo el realismo mágico permite. Al descubrir uno quién es el otro, tienen la oportunidad de conocer su vínculo familiar y esa parte dolorosa que los une.",
        "screenings": []
    },
    {
        "id": "tangles-2026",
        "title": "Tangles",
        "originalTitle": "Tangles",
        "poster": "images/tangles.jpg",
        "director": "Leah Nelson",
        "cast": [
            "Abbi Jacobson",
            "Julia Louis-Dreyfus",
            "Bryan Cranston",
            "Beanie Feldstein",
            "Seth Rogen",
            "Samira Wiley",
            "Wanda Sykes",
            "Bowen Yang"
        ],
        "year": 2026,
        "duration": 101,
        "country": "Canadá, Estados Unidos",
        "genres": [
            "Animación",
            "Drama",
            "Cine biográfico"
        ],
        "synopsis": "Sarah deja atrás su apasionante vida como activista y artista en el San Francisco de los noventa cuando se ve obligada a regresar a su pequeña y conservadora ciudad, de la que huyó hace unos años, al enterarse de que el Alzheimer ha empezado a socavar la vibrante personalidad de su madre. Obligada a madurar a toda velocidad, deberá compaginar una nueva relación, sus ambiciones profesionales y una familia de lo más excéntrica, con la que hace un viaje de ida y vuelta a México en un último esfuerzo para convencerles de que se tomen la situación en serio. Frente a una realidad desconcertante que no puede controlar, Sarah no tendrá más remedio que encontrar un equilibrio aceptando el deterioro de su madre y la maravillosa imperfección de su familia, si quiere ser la hija que necesitan.",
        "screenings": []
    },
    {
        "id": "woman-unknown-2026",
        "title": "Woman Unknown",
        "originalTitle": "Kvinde Ukendt",
        "poster": "images/woman-unknown.jpg",
        "director": "May el-Toukhy",
        "cast": [
            "Mathilde Arcel",
            "Carsten Bjørnlund",
            "Thorbjørn Hedegaard",
            "Marina Bouras",
            "Mia Plantin",
            "Sofia Nolsøe",
            "Flora Yde Sander",
            "Mikael Birkkjær"
        ],
        "year": 2026,
        "duration": 126,
        "country": "Dinamarca, Suecia, Letonia",
        "genres": [
            "Drama",
            "Cine histórico",
            "Thriller psicológico"
        ],
        "synopsis": "Marie, una joven niñera y criada, está a punto de casarse con Christian, un rico viudo de mayor edad para quien trabaja. Pero Marie guarda un secreto vergonzoso. Durante la Segunda Guerra Mundial, mantuvo una relación íntima con un soldado alemán. Ahora, el pasado de Marie amenaza con alcanzarla y se ve obligada a hacer todo lo que esté en su mano para conservar su nueva posición como señora de la casa en medio de la anarquía de la posguerra.",
        "screenings": []
    },
    {
        "id": "timestamp-2025",
        "title": "Timestamp",
        "originalTitle": "Timestamp",
        "poster": "images/timestamp.jpg",
        "director": "Kateryna Gornostai",
        "cast": [],
        "year": 2025,
        "duration": 125,
        "country": "Ucrania, Luxemburgo, Países Bajos, Francia",
        "genres": [
            "Documental",
            "Cine social",
            "Bélico"
        ],
        "synopsis": "Mantener las escuelas abiertas en Ucrania es un intento de recuperar, al menos en parte, la normalidad que tenían antes de la guerra. Sin entrevistas, narración ni recreaciones, Timestamp ofrece una mirada a cómo la guerra está afectando a la vida cotidiana de estudiantes y profesores. La película tiene una estructura de mosaico: explora cómo funciona una escuela, tanto presencialmente como en línea, en estos tiempos terribles, tanto en el frente como lejos de él, y cómo la vida cotidiana está entrelazada con un peligro constante.",
        "screenings": []
    },
    {
        "id": "gentle-monster-2026",
        "title": "Gentle Monster",
        "originalTitle": "Gentle Monster",
        "poster": "images/gentle-monster.jpg",
        "director": "Marie Kreutzer",
        "cast": [
            "Léa Seydoux",
            "Catherine Deneuve",
            "Jella Haase",
            "Sylvester Groth",
            "Laurence Rupp",
            "Anton Rubtsov",
            "Katharina Lorenz",
            "Jeanne Werner"
        ],
        "year": 2026,
        "duration": 115,
        "country": "Austria, Francia",
        "genres": [
            "Drama"
        ],
        "synopsis": "Lucy, cantante y pianista, acaba de trasladar a su familia de un piso en la ciudad a una casa en el campo con la esperanza de que se recupere de un profundo desgaste y agotamiento profesional.",
        "screenings": []
    },
    {
        "id": "la-deriva-2026",
        "title": "La deriva",
        "originalTitle": "Dust",
        "poster": "images/la-deriva.jpg",
        "director": "Tsai Ming-Liang",
        "cast": [
            "Lee Kang-sheng"
        ],
        "year": 2026,
        "duration": 80,
        "country": "España, Taiwán",
        "genres": [
            "Cine de autor",
            "Experimental",
            "Documental"
        ],
        "synopsis": "La undécima película de la serie El Caminante sigue al caminante por San Sebastián. Deambula por el Peine del Viento, donde el mar se alza y rompe contra la orilla. En el camino se cruza con un viejo caserío vasco, un hombre silencioso, una mujer que bebe agua, una mujer que fuma, punks reunidos en un bar de rock, y gente en el barrio antiguo al atardecer. El Sutra del Diamante habla de todos los seres vivos con estas palabras: «Las motas de polvo no son motas de polvo; por eso se llaman motas de polvo».",
        "screenings": []
    },
    {
        "id": "erem-una-gran-familia-2026",
        "title": "Érem una gran família",
        "originalTitle": "Érem una gran família",
        "poster": "images/erem-una-gran-familia.jpg",
        "director": "Cristina Rosselló",
        "cast": [],
        "year": 2026,
        "duration": 80,
        "country": "España, Colombia",
        "genres": [
            "Documental",
            "Cine histórico",
            "Memoria"
        ],
        "synopsis": "Miquelina, Josep y, más tarde, su hijo Pattet, filmaron sus vidas entre 1942 y 1999 sin otro propósito que crear recuerdos para el futuro. Sin saberlo, capturaron una cara del siglo XX próxima a los poderes del Estado.",
        "screenings": []
    },
    {
        "id": "derek-vs-derek-2026",
        "title": "Derek vs Derek",
        "originalTitle": "Derek vs Derek",
        "poster": "images/derek-vs-derek.jpg",
        "director": "James Damer Dawson",
        "cast": [],
        "year": 2026,
        "duration": 88,
        "country": "Reino Unido",
        "genres": [
            "Documental",
            "Cine social",
            "Comedia"
        ],
        "synopsis": "Dos granjeros vecinos, ambos llamados Derek, encarnan dos formas opuestas de imaginar el futuro del campo. Mientras uno defiende la agricultura intensiva como garantía para producir alimentos, el otro transforma sus tierras en un refugio para la vida salvaje. Entre animales fugados, discusiones y mucho humor, su rivalidad convierte un conflicto vecinal en una pregunta urgente: ¿Cómo podemos alimentar a una población creciente y, al mismo tiempo, devolver espacio a una naturaleza cada vez más amenazada?",
        "screenings": []
    },
    {
        "id": "la-pieta-2026",
        "title": "La Pietà",
        "originalTitle": "La Pietà",
        "poster": "images/la-pieta.jpg",
        "director": "Pepe Andreu, Rafa Molés",
        "cast": [],
        "year": 2026,
        "duration": 82,
        "country": "España, Islandia, Lituania",
        "genres": [
            "Documental",
            "Cine social",
            "Naturaleza"
        ],
        "synopsis": "En una remota granja al pie del mayor glaciar de Islandia, los recuerdos de una familia se entrelazan con un paisaje que está desapareciendo. A través de fotografías, voces y una poderosa memoria íntima, La Pietà convierte el retroceso del hielo en una historia sobre el paso del tiempo, la pérdida y nuestra relación con la naturaleza. Un relato bello y conmovedor que nos recuerda que, cuando un paisaje desaparece, también se desvanece parte de la memoria de quienes aprendieron a vivir junto a él.",
        "screenings": []
    },
    {
        "id": "let-our-mountains-live-2026",
        "title": "Let Our Mountains Live",
        "originalTitle": "Let Our Mountains Live",
        "poster": "images/let-our-mountains-live.jpg",
        "director": "Håvard Bustnes",
        "cast": [],
        "year": 2026,
        "duration": 100,
        "country": "Noruega, Finlandia",
        "genres": [
            "Documental",
            "Cine social",
            "Ecología"
        ],
        "synopsis": "En las montañas de Noruega, uno de los mayores proyectos eólicos de Europa amenaza las tierras de pastoreo de las que dependen las comunidades sami y su cultura ancestral. Aunque el Tribunal Supremo reconoce que la instalación vulnera sus derechos, las turbinas permanecen. Let Our Mountains Live acompaña su lucha frente al Estado y plantea una incómoda paradoja: ¿puede construirse una transición verde sacrificando a quienes llevan generaciones protegiendo el territorio? Un relato sobre justicia climática, poder y resistencia indígena.",
        "screenings": []
    },
    {
        "id": "christiania-2026",
        "title": "Christiania",
        "originalTitle": "Christiania",
        "poster": "images/christiania.jpg",
        "director": "Karl Friis Forchhammer",
        "cast": [],
        "year": 2026,
        "duration": 93,
        "country": "Dinamarca",
        "genres": [
            "Documental",
            "Cine social",
            "Historia"
        ],
        "synopsis": "Christiania es uno de los experimentos comunitarios más singulares de Europa: una comuna autogestionada que durante más de cinco décadas ha intentado construir una forma de vida basada en la libertad, la creatividad y la democracia por consenso. A través de un extraordinario archivo y una mirada cercana y llena de humor, el documental recorre sus ideales, tensiones y transformaciones, preguntándose hasta qué punto una comunidad puede cambiar para sobrevivir sin renunciar a aquello que la hizo única.",
        "screenings": []
    },
    {
        "id": "elements-of-balance-2025",
        "title": "Elements of(f) Balance",
        "originalTitle": "Elements of(f) Balance",
        "poster": "images/elements-of-balance.jpg",
        "director": "Othmar Schmiderer",
        "cast": [],
        "year": 2025,
        "duration": 100,
        "country": "Austria, Alemania",
        "genres": [
            "Documental",
            "Ecología",
            "Cine social"
        ],
        "synopsis": "Elements of(f) Balance nos invita a adentrarnos en ecosistemas apenas explorados que emergen entre las ruinas de un modelo basado en la explotación de la naturaleza. Lejos de plantear una visión distópica del futuro, el documental dirige la mirada hacia otras formas posibles de habitar el mundo: relaciones basadas en la interdependencia, la cooperación y la recuperación de vínculos que parecían olvidados. Una película que propone repensar nuestra relación con el entorno y descubrir, en medio de la crisis ecológica, nuevas posibilidades de equilibrio entre los seres humanos y los ecosistemas de los que formamos parte.",
        "screenings": []
    },
    {
        "id": "vanishing-tracks-2026",
        "title": "Vanishing Tracks",
        "originalTitle": "Vanishing Tracks",
        "poster": "images/vanishing-tracks.jpg",
        "director": "Hamed Zolfaghari",
        "cast": [],
        "year": 2026,
        "duration": 93,
        "country": "Francia, Irán, Noruega, Corea del Sur, Catar",
        "genres": [
            "Documental",
            "Cine social",
            "Antropológico"
        ],
        "synopsis": "En Irán, Valiollah y Dorna viven los últimos años de una existencia nómada amenazada por la sedentarización y por un mundo que cambia demasiado deprisa. Mientras sus hijos miran hacia la ciudad, ellos intentan mantener un vínculo con el territorio, el rebaño y una forma de vida heredada durante generaciones. El robo de parte de sus animales acentúa una distancia que ya estaba creciendo. Íntimo y contemplativo, el documental reflexiona sobre todo aquello que se pierde cuando el progreso rompe los lazos entre comunidad, memoria y paisaje.",
        "screenings": []
    },
    {
        "id": "yanuni-2025",
        "title": "Yanuni",
        "originalTitle": "Yanuni",
        "poster": "images/yanuni.jpg",
        "director": "Richard Ladkani",
        "cast": [
            "Juma Xipaia"
        ],
        "year": 2025,
        "duration": 112,
        "country": "Austria, Brasil, Estados Unidos, Canadá, Alemania",
        "genres": [
            "Documental",
            "Cine social",
            "Ecología"
        ],
        "synopsis": "En la Amazonia brasileña, la líder indígena Juma Xipaia lleva años defendiendo su territorio frente a la minería ilegal, la violencia y los intereses que amenazan la selva. Yanuni acompaña de cerca una lucha que es política, ambiental y profundamente personal, especialmente cuando la maternidad introduce una nueva dimensión de futuro. Íntima y urgente, la película conecta la defensa de los pueblos indígenas con la protección de uno de los ecosistemas esenciales del planeta y recuerda que cuidar la Amazonia es también decidir qué mundo dejamos a quienes vienen detrás.",
        "screenings": []
    },
    {
        "id": "durmiendo-con-lobos-2026",
        "title": "Durmiendo con lobos",
        "originalTitle": "Durmiendo con lobos",
        "poster": "images/durmiendo-con-lobos.jpg",
        "director": "Andoni Canela",
        "cast": [
            "Andoni Canela",
            "Amaia Canela"
        ],
        "year": 2026,
        "duration": 93,
        "country": "España",
        "genres": [
            "Documental",
            "Naturaleza",
            "Cine familiar"
        ],
        "synopsis": "Durante cinco años, Andoni Canela y su hija Amaia comparten un mismo sueño: ver lobos en libertad. Entre montañas, noches bajo las estrellas y mucha paciencia, descubrirán que encontrar al lobo es solo el principio. Un viaje para comprender que el futuro del lobo es también el futuro de nuestros bosques y montañas.",
        "screenings": []
    },
    {
        "id": "hijas-del-bosque-2026",
        "title": "Hijas del Bosque",
        "originalTitle": "Hijas del Bosque",
        "poster": "images/hijas-del-bosque.jpg",
        "director": "Otilia Portillo",
        "cast": [],
        "year": 2026,
        "duration": 95,
        "country": "México",
        "genres": [
            "Documental",
            "Naturaleza",
            "Científico"
        ],
        "synopsis": "En los bosques de México, dos micólogas indígenas se adentran en el fascinante universo de los hongos, donde saberes ancestrales y ciencia contemporánea se encuentran. Hijas del bosque es una experiencia cautivadora, tierna y sorprendente que combina documental, ciencia y especulación para descubrir las conexiones invisibles que sostienen la vida. Un viaje sensorial y casi mágico que invita a mirar la naturaleza de otra manera y a imaginar futuros basados en el cuidado, la interdependencia y la colaboración entre especies.",
        "screenings": []
    },
    {
        "id": "gallega-invernal-avenida-saenz-1073-2026",
        "title": "Gallega invernal + Avenida Saenz 1073",
        "originalTitle": "Gallega invernal + Avenida Saenz 1073",
        "poster": "images/gallega-invernal-avenida-saenz-1073.jpg",
        "director": "Lucía Seles",
        "cast": [],
        "year": 2026,
        "duration": 130,
        "country": "Argentina, España",
        "genres": [
            "Cine de autor",
            "Documental",
            "Experimental"
        ],
        "synopsis": "Programa doble compuesto por dos obras de Lucía Seles. Gallega invernal (2026, 65'): Cuando una mujer ama a una confitería. Avenida Saenz 1073 - video dedicado a la enfermedad de mi padre (2025, 65'): Una de las personas que aparecían al final de The Urgency of Death visita la casa donde vivía de pequeña y hablan de muchas cosas que destruyeron a su padre.",
        "screenings": []
    },
    {
        "id": "el-deshielo-2026",
        "title": "El deshielo",
        "originalTitle": "The Meltdown",
        "poster": "images/el-deshielo.jpg",
        "director": "Manuela Martelli",
        "cast": [
            "Maya O'Rourke",
            "Maia Rae Domagala",
            "Saskia Rosendahl",
            "Jakub Gierszał",
            "Paulina Urrutia",
            "Mauricio Pesutic"
        ],
        "year": 2026,
        "duration": 108,
        "country": "Chile, Estados Unidos, España, México",
        "genres": [
            "Drama",
            "Thriller"
        ],
        "synopsis": "Chile, 1992. Mientras se aloja en el remoto hotel de sus abuelos, cerca de una estación de esquí de los Andes, Inés (9) entabla amistad con Hanna (15), una esquiadora alemana. Cuando Hanna desaparece sin dejar rastro, la búsqueda de la joven saca a la luz verdades ocultas.",
        "screenings": []
    },
    {
        "id": "se-busca-2026",
        "title": "Se busca",
        "originalTitle": "Se busca",
        "poster": "images/se-busca.jpg",
        "director": "Kenya Márquez",
        "cast": [
            "Rocío Guzmán",
            "Camila Calónico",
            "Eileen Yañez",
            "Fabián Corres"
        ],
        "year": 2026,
        "duration": 97,
        "country": "México",
        "genres": [
            "Drama",
            "Cine independiente"
        ],
        "synopsis": "René, una adolescente solitaria, insegura y rebelde, huye de sus sofocantes padres ante el mar de dudas en que se ahoga. Eso la llevará a recorrer un trayecto de dos mil kilómetros hacia Ciudad Juárez donde presiente que algo la llama y que supondrá también un revelador viaje interior.",
        "screenings": []
    },
    {
        "id": "ah-girl-2026",
        "title": "Ah Girl",
        "originalTitle": "Ah Girl",
        "poster": "images/ah-girl.jpg",
        "director": "Ang Geck Geck Priscilla",
        "cast": [
            "Ong Xuan Jing",
            "Sydney Wong",
            "Doreen Toh",
            "James Seah",
            "Carrie Wong",
            "Benjamin Heng"
        ],
        "year": 2026,
        "duration": 99,
        "country": "Singapur",
        "genres": [
            "Drama",
            "Cine independiente"
        ],
        "synopsis": "Singapur, 1994: Ah Girl, de siete años, vive con su hermana pequeña, Ah Tian, su padre y su abuela tras la separación de sus padres. Su madre las visita los fines de semana y colma a las niñas de comida y juguetes. Cuando Mamá le pide a Ah Girl que elija si quiere vivir con ella, la niña se debate entre complacerla y quedarse con su padre y su hermana. A lo largo del año, Ah Girl empieza a comprender lo inusual y frágil que es su situación familiar. Sus padres inician nuevas relaciones, el dinero escasea y existe la posibilidad de que Ah Tian tenga que marcharse. Entre aventuras infantiles, travesuras, accidentes, momentos felices y momentos de tristeza, Ah Girl lucha con la incertidumbre sobre el futuro de su familia y sobre cuál será, finalmente, su lugar.",
        "screenings": []
    },
    {
        "id": "kairos-2026",
        "title": "Kaïros",
        "originalTitle": "Kaïros",
        "poster": "images/kairos.jpg",
        "director": "Jennifer Alleyn",
        "cast": [
            "Emmanuel Schwartz",
            "Olivia Palacci",
            "Elsa Guedj",
            "Jennifer Alleyn",
            "Philippe-Audrey Larrue-St-Jacques"
        ],
        "year": 2026,
        "duration": 90,
        "country": "Canadá",
        "genres": [
            "Drama",
            "Cine independiente"
        ],
        "synopsis": "Tras un año rodando en el extranjero, Manu, un actor de 39 años que en su día gozó de gran reconocimiento, regresa a su ciudad natal e intenta abrirse de nuevo camino en la industria. Contra todo pronóstico, consigue un trabajo como presentador de un programa nocturno de radio con llamadas en directo. En plena crisis existencial, Manu utiliza ese espacio para dar voz a las preguntas filosóficas que lo atormentan durante las largas noches. A través de sus conversaciones con los oyentes, un grupo de almas solitarias, su vida comienza a cobrar un nuevo sentido.",
        "screenings": []
    },
    {
        "id": "la-gradiva-2026",
        "title": "La Gradiva",
        "originalTitle": "La Gradiva",
        "poster": "images/la-gradiva.jpg",
        "director": "Marine Atlan",
        "cast": [
            "Colas Quignard",
            "Suzanne Gerin",
            "Mitia Capellier",
            "Antonia Buresi"
        ],
        "year": 2026,
        "duration": 145,
        "country": "Francia, Italia",
        "genres": [
            "Drama",
            "Cine de autor",
            "Misterio"
        ],
        "synopsis": "Un pequeño grupo de estudiantes de secundaria franceses se embarca en un viaje escolar a Pompeya para explorar sus ruinas y los cuerpos petrificados por el Vesubio en el año 79 d.C. En esta ciudad fantasma, de repente se ven invadidos por una sensación de vértigo.",
        "screenings": []
    },
    {
        "id": "metropolis-live-morales-2027",
        "title": "Metrópolis (Live by Morales)",
        "originalTitle": "Metropolis",
        "poster": "images/metropolis.jpg",
        "director": "Fritz Lang",
        "cast": [
            "Brigitte Helm",
            "Alfred Abel",
            "Gustav Fröhlich",
            "Rudolf Klein-Rogge"
        ],
        "year": 1927,
        "duration": 153,
        "country": "Alemania",
        "genres": [
            "Ciencia ficción",
            "Cine mudo",
            "Cine clásico",
            "Cine-concierto"
        ],
        "synopsis": "Basada en la novela de Thea von Harbou, cuenta la historia de una ciudad del futuro donde la máquina es dios. Los obreros, criados de la máquina, viven en una ciudad subterránea, sostenidos en su resignación por una joven pura, enamorada del hijo de su patrón, a quien les presenta como su futuro liberador.\n\nObra maestra del expresionismo alemán, esta sesión cuenta con música original tocada en directo y creada para la ocasión por el pianista y compositor de música electrónica Morales: una propuesta vibrante y juguetona, con sonidos sintéticos, experimentales y aroma a dreampop.",
        "screenings": [
            {
                "cinema": "mk2 Cine Paz",
                "date": "2027-02-06",
                "time": "20:00",
                "version": "Centenario de Metrópolis (mk2 y Café Kino): proyección en 35mm con música electrónica en directo de Morales"
            }
        ]
    },
    {
        "id": "chivalric-tornado-1989",
        "title": "Chivalric Tornado",
        "originalTitle": "Chivalric Tornado",
        "poster": "images/chivalric-tornado.jpg",
        "director": "",
        "cast": [
            "Jack Long",
            "Mark Long"
        ],
        "year": 1989,
        "duration": 90,
        "country": "Taiwán",
        "genres": [
            "Comedia",
            "Acción",
            "Terror",
            "Trash"
        ],
        "synopsis": "Los Jiang Shi, también conocidos como vampiros chinos, protagonizan esta sesión de jarana, desmadre y caos sobrenatural, que reinventa y trasciende el concepto de vergüenza ajena. La película cuenta las desopilantes aventuras de un inocente niño vampiro que emprende la búsqueda de sus padres mientras encadena los sucesos más insólitos y se enfrenta a zombis, hechiceros excéntricos, criaturas imposibles y hasta toros de lidia mutantes. Supuestamente concebida para el público infantil, está atiborrada de violencia descarnada, palabrotas, chistes pervertidos y peleas prácticamente ininterrumpidas.",
        "screenings": []
    },
    {
        "id": "quien-engano-a-roger-rabbit-1988",
        "title": "¿Quién engañó a Roger Rabbit?",
        "originalTitle": "Who Framed Roger Rabbit",
        "poster": "images/quien-engano-a-roger-rabbit.jpg",
        "director": "Robert Zemeckis",
        "cast": [
            "Bob Hoskins",
            "Christopher Lloyd",
            "Joanna Cassidy",
            "Charles Fleischer",
            "Kathleen Turner"
        ],
        "year": 1988,
        "duration": 104,
        "country": "Estados Unidos",
        "genres": [
            "Animación",
            "Comedia",
            "Cine negro",
            "Fantasía"
        ],
        "synopsis": "Hollywood, 1947. Eddie Valiant, un detective privado cínico y alcohólico, es contratado para investigar un caso de celos que involucra a Jessica Rabbit, la sensual esposa de la estrella de dibujos animados Roger Rabbit. Cuando el dueño del club nocturno en el que trabaja Jessica aparece asesinado, todas las pruebas apuntan a Roger, desatando una divertida e ingeniosa conspiración entre el mundo real y el de los 'toons'.",
        "screenings": [
            {
                "cinema": "mk2 Cine Paz",
                "date": "2026-12-12",
                "time": "12:00"
            }
        ]
    },
    {
        "id": "la-donna-scimmia-1964",
        "title": "Se acabó el negocio",
        "originalTitle": "La donna scimmia",
        "poster": "images/la-donna-scimmia.jpg",
        "director": "Marco Ferreri",
        "cast": [
            "Ugo Tognazzi",
            "Annie Girardot",
            "Ernesto Grassi",
            "Ugo Rossi",
            "Federico von Ruffin"
        ],
        "year": 1964,
        "duration": 89,
        "country": "Italia, Francia",
        "genres": [
            "Drama",
            "Comedia dramática",
            "Cine clásico"
        ],
        "synopsis": "En Nápoles, un hombre sin escrúpulos llamado Antonio descubre en un asilo a María, una joven joven cuyo cuerpo está completamente cubierto de vello. Viendo una oportunidad lucrativa, decide sacarla de allí, casarse con ella y exhibirla en público como si fuera una atracción de feria, un eslabón perdido. La película retrata con crudeza y acidez la crueldad de la sociedad y la explotación humana.",
        "screenings": []
    },
    {
        "id": "peppermint-frappe-1967",
        "title": "Peppermint Frappé",
        "originalTitle": "Peppermint Frappé",
        "poster": "images/peppermint-frappe.jpg",
        "director": "Carlos Saura",
        "cast": [
            "Geraldine Chaplin",
            "José Luis López Vázquez",
            "Alfredo Mayo",
            "Amelia de la Torre",
            "María Rosa Salgado"
        ],
        "year": 1967,
        "duration": 92,
        "country": "España",
        "genres": [
            "Drama",
            "Cine psicológico",
            "Cine clásico"
        ],
        "synopsis": "Julián, un médico conservador y solitario de provincias, se reencuentra tras muchos años con su amigo de la infancia Pablo, un hombre moderno y cosmopolita que regresa de viajar por el mundo acompañado de su misteriosa y exótica esposa, Elena. Julián queda obsesionado con Elena, una fijación que le evoca un amor de juventud y que poco a poco se irá convirtiendo en una turbia y peligrosa obsesión.",
        "screenings": []
    },
    {
        "id": "belle-epoque-1992",
        "title": "Belle Époque",
        "originalTitle": "Belle Époque",
        "poster": "images/belle-epoque.jpg",
        "director": "Fernando Trueba",
        "cast": [
            "Jorge Sanz",
            "Maribel Verdú",
            "Penélope Cruz",
            "Miriam Díaz-Aroca",
            "Ariadna Gil",
            "Gabino Diego",
            "Fernando Fernán Gómez"
        ],
        "year": 1992,
        "duration": 102,
        "country": "España",
        "genres": [
            "Comedia romántica",
            "Comedia dramática",
            "Cine clásico español"
        ],
        "synopsis": "En el invierno de 1931, poco antes de que se proclame la Segunda República española, Fernando, un joven soldado desertor, llega a un apacible paraje rural donde es acogido por Manolo, un artista bohemio y cínico que vive retirado del mundo. La tranquilidad del lugar se altera cuando las cuatro hermosas y muy diferentes hijas de Manolo —Clara, Violeta, Rocío y Luz— llegan a la casa familiar. Fernando, con su encanto natural, terminará enamorándose y manteniendo idilios sucesivos con todas ellas, en un ambiente idílico lleno de libertad y belleza.",
        "screenings": []
    },
    {
        "id": "la-esposa-americana-1965",
        "title": "La esposa americana",
        "originalTitle": "Il magnifico cornuto",
        "poster": "images/la-esposa-americana.jpg",
        "director": "Gian Luigi Polidoro",
        "cast": [
            "Ugo Tognazzi",
            "Claudia Cardinale",
            "Michèle Girard",
            "Salvo Randone",
            "Gianrico Tedeschi"
        ],
        "year": 1965,
        "duration": 115,
        "country": "Italia, Francia",
        "genres": [
            "Comedia",
            "Sátira",
            "Cine clásico"
        ],
        "synopsis": "Riccardo Vanzi (Ugo Tognazzi) trabaja en una empresa de zapatos en Italia cuando recibe el encargo de viajar a Nueva York. Al llegar a la Gran Manzana quedará maravillado con el confortable nivel de vida y con el famoso Sueño Americano, por lo que decidirá conseguir la ciudadanía a toda costa. Su primera idea es lograrla mediante un matrimonio, pero parece que el sex appeal del hombre latino está en decaída...",
        "screenings": []
    },
    {
        "id": "los-girasoles-ciegos-2008",
        "title": "Los girasoles ciegos",
        "originalTitle": "Los girasoles ciegos",
        "poster": "images/los-girasoles-ciegos.jpg",
        "director": "José Luis Cuerda",
        "cast": [
            "Maribel Verdú",
            "Javier Cámara",
            "Raúl Arévalo",
            "Roger Príncep",
            "José Ángel Egido"
        ],
        "year": 2008,
        "duration": 95,
        "country": "España",
        "genres": [
            "Drama",
            "Guerra civil española",
            "Cine dramático"
        ],
        "synopsis": "Ourense, 1940. En plena posguerra española, la represión franquista asfixia el país. Salvador, un diácono que ha renunciado a los votos, se obsesiona enfermizamente con Elena, una mujer casada cuyo marido, un republicano huido y derrotado, se esconde clandestinamente en un hueco excavado en el dormitorio de la propia casa. Una historia claustrofóbica y llena de tensión sobre el miedo, los secretos y la pérdida de la inocencia.",
        "screenings": []
    },
    {
        "id": "que-dulce-es-morir-asi-1967",
        "title": "Qué dulce es morir así",
        "originalTitle": "Il fischio al naso",
        "poster": "images/que-dulce-es-morir-asi.jpg",
        "director": "Ugo Tognazzi",
        "cast": [
            "Ugo Tognazzi",
            "Tina Louise",
            "Olga Villi",
            "Franca Bettoia",
            "Alicia Brandet",
            "Gildo Tognazzi",
            "Marco Ferreri"
        ],
        "year": 1967,
        "duration": 108,
        "country": "Italia",
        "genres": [
            "Comedia",
            "Comedia negra",
            "Cine clásico"
        ],
        "synopsis": "Un empresario dedicado a la fabricación de productos elaborados en papel acude a visitar y mostrar su producto al director de una sofisticada clínica. Allí le detectan un extraño ruido en la nariz, lo que le obliga a quedarse ingresado en un centro médico que poco a poco se va convirtiendo en una kafkiana y delirante trampa.",
        "screenings": []
    },
    {
        "id": "el-verdugo-1963",
        "title": "El verdugo",
        "originalTitle": "El verdugo",
        "poster": "images/el-verdugo.jpg",
        "director": "Luis García Berlanga",
        "cast": [
            "Nino Manfredi",
            "Emma Penella",
            "José Isbert",
            "Guillermo Marín",
            "Ángel Álvarez",
            "José Luis López Vázquez"
        ],
        "year": 1963,
        "duration": 137,
        "country": "España, Italia",
        "genres": [
            "Comedia negra",
            "Cine clásico",
            "Sátira"
        ],
        "synopsis": "José Luis, un empleado de pompas fúnebres, tiene planes de marchar a Alemania para convertirse en un mecánico respetable. Su novia Carmen es hija de Amadeo, un verdugo oficial que está a punto de jubilarse. Cuando las circunstancias obligan a José Luis a aceptar el puesto de verdugo de su suegro para conseguir una vivienda oficial de protección, se verá atrapado de manera tragicómica en un mecanismo social implacable del que no podrá escapar.",
        "screenings": []
    },
    {
        "id": "el-anacoreta-1976",
        "title": "El anacoreta",
        "originalTitle": "El anacoreta",
        "poster": "images/el-anacoreta.jpg",
        "director": "Juan Estelrich",
        "cast": [
            "Fernando Fernán Gómez",
            "Martine Audard",
            "Claude Dauphin",
            "Maria Asquerino",
            "José María Mompín",
            "Audrey Mestre"
        ],
        "year": 1976,
        "duration": 104,
        "country": "España, Francia",
        "genres": [
            "Comedia dramática",
            "Cine de autor",
            "Cine clásico español"
        ],
        "synopsis": "Fernando Tobajas es un hombre de extrañas costumbres que decide instalarse en el piso superior de un edificio elegante, aislándose voluntariamente del mundo exterior y negándose a salir de la vivienda. Desde su particular encierro, contempla la vida de sus vecinos y mantiene una peculiar relación con ellos, especialmente con la hija de su casero, convirtiendo su excentricidad en una profunda y satírica reflexión sobre la soledad y la libertad en la sociedad moderna.",
        "screenings": []
    },
    {
        "id": "los-muertos-no-se-tocan-nene-2011",
        "title": "Los muertos no se tocan, nene",
        "originalTitle": "Los muertos no se tocan, nene",
        "poster": "images/los-muertos-no-se-tocan-nene.jpg",
        "director": "José Luis García Sánchez",
        "cast": [
            "Carlos Iglesias",
            "Silvia Marsó",
            "Mariola Fuentes",
            "Airas Fernández",
            "Manuel Manquiña",
            "Javier Albalá"
        ],
        "year": 2011,
        "duration": 90,
        "country": "España",
        "genres": [
            "Comedia",
            "Cine costumbrista",
            "Sátira"
        ],
        "synopsis": "Logroño, años 40. A la muerte de un acaudalado patriarca familiar, se desencadena una serie de enredos, tensiones y situaciones rocambolescas en torno al velatorio y al riguroso luto que debe guardar la familia. Basada en la obra póstuma de Rafael Azcona, la película retrata con ironía y cariño las costumbres, la hipocresía social y la picaresca de una época.",
        "screenings": []
    },
    {
        "id": "en-construccion-2001",
        "title": "En construcción",
        "originalTitle": "En construcción",
        "poster": "images/en-construccion.jpg",
        "director": "José Luis Guerin",
        "cast": [],
        "year": 2001,
        "duration": 125,
        "country": "España",
        "genres": [
            "Documental",
            "Cine de autor",
            "Cine social"
        ],
        "synopsis": "Una profunda y paciente mirada a las obras de derribo y construcción en el barrio del Chino (el Raval) de Barcelona. A través del seguimiento de los obreros de la construcción y de los vecinos del barrio, el director José Luis Guerin traza un fascinante fresco humano sobre el paso del tiempo, la gentrificación, las raíces y la transformación de la ciudad y sus gentes.",
        "screenings": []
    },
    {
        "id": "poet-2021",
        "title": "Poet",
        "originalTitle": "Aqyn",
        "poster": "images/poet.jpg",
        "director": "Darezhan Omirbayev",
        "cast": [
            "Teoman Kurt",
            "Miras Izbasarov",
            "Aidyn Sakhatov",
            "Raushan Bekisheva"
        ],
        "year": 2021,
        "duration": 105,
        "country": "Kazajistán",
        "genres": [
            "Drama",
            "Cine de autor"
        ],
        "synopsis": "Darezhan Omirbayev presenta la historia de Aidar, un modesto profesor de literatura y poeta que vive en Kazajistán y que lucha por mantener su integridad artística y su pasión por la creación literaria en un mundo indiferente a la cultura. Paralelamente, la película entrelaza su destino con la trágica figura histórica del célebre poeta kazajo Isatay Taimanov, explorando la soledad del creador a través de distintas épocas.",
        "screenings": []
    },
    {
        "id": "los-ahogados-2020",
        "title": "Los ahogados",
        "originalTitle": "Los ahogados",
        "poster": "images/los-ahogados.jpg",
        "director": "Juan Sebastián Jácome",
        "cast": [
            "Giovanna Andrade",
            "Fernando Arze Echalar",
            "Amelia Yépez"
        ],
        "year": 2020,
        "duration": 90,
        "country": "Colombia, Ecuador",
        "genres": [
            "Thriller",
            "Suspense",
            "Drama"
        ],
        "synopsis": "Cuando Marcela, una novelista emergente, regresa a casa con su familia, descubre que su joven empleada doméstica ha sido encontrada muerta en la piscina del patio trasero. Días después, se confirma que la muerte fue un homicidio. La familia de Marcela se convierte entonces en blanco de un acoso anónimo y ella comienza a volverse cada vez más paranoica. Mientras investiga la verdad detrás de la misteriosa muerte, su percepción entre la realidad y la ilusión comienza a desdibujarse.",
        "screenings": []
    },
    {
        "id": "laca-y-palomitas-halloween-2026",
        "title": "Laca y Palomitas: Película SORPRESA Edición HALLOWEEN",
        "originalTitle": "Película Sorpresa (Edición Halloween)",
        "poster": "images/laca-y-palomitas-halloween.jpg",
        "director": "Desconocido",
        "cast": [],
        "year": 2026,
        "duration": 0,
        "country": "España",
        "genres": [
            "Terror",
            "Comedia",
            "Especial / Sesión Golfa"
        ],
        "synopsis": "Una colaboración especial de La Caneli con Cines Embajadores. Presentación de La Caneli y proyección. En esta ocasión déjate sorprender por la terrorífica elección de La Caneli para esta sesión especial de Halloween. ¡Anímate y ven con tu mejor disfraz porque puede que salgas con un premio! Llévate unas palomitas pequeñas gratis con tu entrada.",
        "screenings": []
    },
    {
        "id": "nunkui-2026",
        "title": "Nunkui",
        "originalTitle": "Nunkui",
        "poster": "images/nunkui.jpg",
        "director": "Verenice Benítez",
        "cast": [
            "Sana Maiche",
            "Domingo Ankuash",
            "Entsa Maiche",
            "Diana Mashienda",
            "Blanca Lewin"
        ],
        "year": 2026,
        "duration": 91,
        "country": "Ecuador, Chile, Alemania",
        "genres": [
            "Drama",
            "Cine indígena",
            "Ficción"
        ],
        "synopsis": "Nunkui es el espíritu femenino de la huerta y también el nombre de una niña shuar que crece en un mundo exuberante de plantas, animales, espíritus y una extensa familia. Entre sueños premonitorios y el avance de la minería en la cordillera amazónica, Nunkui busca su lugar en el mundo, guiada por su abuelo, un antiguo líder shuar.",
        "screenings": []
    },
    {
        "id": "hiedra-2025",
        "title": "Hiedra",
        "originalTitle": "Hiedra",
        "poster": "images/hiedra.jpg",
        "director": "Ana Cristina Barragán",
        "cast": [
            "Simone Bucio",
            "Francis Eddú Llumiquinga",
            "Dorothy Egas",
            "Jorge Mario Lozada",
            "Joshua Joza"
        ],
        "year": 2025,
        "duration": 98,
        "country": "Ecuador, México, Francia, España",
        "genres": [
            "Drama",
            "Cine de autor",
            "Adolescencia"
        ],
        "synopsis": "Azucena, una mujer de 30 años, espía a los adolescentes de un hogar para menores. Busca en sus juegos y en sus vínculos algo de su pasado, impulsada por un suceso que marcó su propia adolescencia y la detuvo en el tiempo. Su interés se centra principalmente en Julio, de 17 años. Aunque sus universos sociales los distancian, sus heridas y el descubrimiento del otro guían su viaje hacia las rocas de un volcán, donde ambos personajes, marcados por la ausencia, se transforman en otra cosa.",
        "screenings": []
    },
    {
        "id": "por-el-camino-de-en-medio-2026",
        "title": "Por el camino de en medio",
        "originalTitle": "Por el camino de en medio",
        "poster": "images/por-el-camino-de-en-medio.jpg",
        "director": "Arsenio Mayo Mateos",
        "cast": [
            "Juan Luis Cano",
            "Manolo Lama",
            "Marta Belenguer",
            "Pablo Carbonell",
            "Rosario Pardo"
        ],
        "year": 2026,
        "duration": 119,
        "country": "España",
        "genres": [
            "Drama",
            "Comedia dramática",
            "Humor negro"
        ],
        "synopsis": "Un hombre maduro de Carabanchel intenta salir adelante entre trabajos eventuales y dificultades que nunca cesan. La repentina muerte de su madre le lleva a replantearse la vida, hasta que algo insólito sucede en su barrio y decide tirar por el camino de en medio. Es una comedia dramática de humor negro y tono surrealista, a la manera de Azcona y Berlanga, rodada casi íntegramente en Carabanchel con más de un centenar de vecinos y entidades culturales del distrito.",
        "screenings": []
    },
    {
        "id": "ciudad-sin-sueno-2025",
        "title": "Ciudad sin sueño",
        "originalTitle": "Ciudad sin sueño",
        "poster": "images/ciudad-sin-sueno.jpg",
        "director": "Guillermo Galoe",
        "cast": [
            "Antonio Fernández Gabarre",
            "Bilal Sedraoui",
            "Jesús Fernández Silva",
            "Luis Bértolo"
        ],
        "year": 2025,
        "duration": 97,
        "country": "España, Francia",
        "genres": [
            "Drama",
            "Cine social",
            "Cine de autor"
        ],
        "synopsis": "Toni, un chico gitano de 15 años, vive en el asentamiento irregular más grande de Europa, a las afueras de Madrid. Orgulloso de pertenecer a una familia de chatarreros, sigue a su abuelo a todas partes. Pero los derribos se acercan a su parcela y su abuelo se niega a marcharse, sea cual sea el sacrificio. En oscuras noches sin electricidad, mientras las leyendas de su infancia cobran vida, Toni debe elegir: enfrentarse a un futuro incierto o aferrarse a un mundo que se desvanece.",
        "screenings": [
            {
                "cinema": "Cine Doré",
                "date": "2026-12-11",
                "time": "17:30",
                "version": "Sesión precedida de presentación y coloquio con la productora Marina García López, los actores Antonio Fernández Gabarre y Bilal Sedraoui, y la investigadora María García Mayo."
            }
        ]
    },
    {
        "id": "spain-is-not-different-2026",
        "title": "You no Mashallah! + Spain is not different",
        "originalTitle": "Spain is not different",
        "poster": "images/spain-is-not-different.jpg",
        "director": "Samuel Sebastian",
        "cast": [
            "Alba Yturralde",
            "Esther Mamadou",
            "Jem Gil",
            "Lucrecia Masserani"
        ],
        "year": 2026,
        "duration": 90,
        "country": "España",
        "genres": [
            "Drama",
            "Cine social",
            "Cortometraje / Largometraje"
        ],
        "synopsis": "Incluye la proyección del cortometraje «You no Mashallah!» de Juanfer Andrés y Laura Vago (13 mins). A continuación, «Spain is not different»: rodada en blanco y negro durante las Fallas de Valencia, sigue a una mujer recién llegada a España que busca salir adelante en una ciudad en plena fiesta. En su camino encuentra a otras mujeres en su misma situación, con las que comparte la lucha diaria por encontrar su lugar. Ganadora de múltiples premios en festivales internacionales.",
        "screenings": []
    },
    {
        "id": "soy-tribulete-7-2026",
        "title": "Deseos Mayores + Soy Tribulete 7",
        "originalTitle": "Soy Tribulete 7",
        "poster": "images/soy-tribulete-7.jpg",
        "director": "Elisa González, Leah Pattem",
        "cast": [
            "Ana Martín García"
        ],
        "year": 2026,
        "duration": 53,
        "country": "España",
        "genres": [
            "Documental",
            "Cine social",
            "Cortometraje / Largometraje"
        ],
        "synopsis": "Incluye la proyección del cortometraje «Deseos Mayores» de Regina Carolina y Natalia Prieto (16 minutos). A continuación, «Soy Tribulete 7»: en un edificio centenario de Lavapiés convive una comunidad de vecinos diversa e intergeneracional. Cuando su permanencia en el edificio se pone en duda, se unen y encuentran en la cultura y en el apoyo del barrio su manera de seguir adelante. Narra la actriz Ana Martín García. Presentado en el Museo Reina Sofía.",
        "screenings": []
    },
    {
        "id": "aminetu-2026",
        "title": "Aminetu",
        "originalTitle": "Aminetu",
        "poster": "images/aminetu.jpg",
        "director": "Lucía Muñoz Lucena",
        "cast": [
            "Aminetu Haidar",
            "José Manuel García-Margallo",
            "Luis Planas",
            "Pilar del Río",
            "Pepe Viyuela"
        ],
        "year": 2026,
        "duration": 92,
        "country": "España",
        "genres": [
            "Documental",
            "Docuthriller",
            "Derechos humanos"
        ],
        "synopsis": "Docuthriller sobre Aminetu Haidar, defensora saharaui de los derechos humanos, Premio Nobel Alternativo 2019 y candidata al Premio Nobel de la Paz. En 2009, al volver de Nueva York tras recibir el Premio al Coraje Civil, quedó retenida en Lanzarote, donde mantuvo una huelga de hambre de 32 días que despertó una oleada internacional de solidaridad. Con testimonios de José Manuel García-Margallo, Luis Planas, Pilar del Río y Pepe Viyuela, entre otros.",
        "screenings": []
    },
    {
        "id": "buscando-a-lisette-2026",
        "title": "My name is Hope + Buscando a Lisette",
        "originalTitle": "Buscando a Lisette",
        "poster": "images/buscando-a-lisette.jpg",
        "director": "Agustín Ostos Robina, Pablo García-Inés Aguado",
        "cast": [],
        "year": 2026,
        "duration": 65,
        "country": "Colombia",
        "genres": [
            "Documental",
            "Cine social",
            "Cortometraje / Largometraje"
        ],
        "synopsis": "Incluye la proyección del cortometraje «My name is Hope» de Sherwan Haji (20 mins). A continuación, «Buscando a Lisette»: En 2014, mientras rodaba un documental en las selvas del Putumayo junto a los periodistas David Beriain y Roberto Fraile, Pablo García-Inés conoció a Lisette, una adolescente de 17 años a la que apodaban «La Cachorra» y cuyo sueño era conocer el mar. Siete años después, dos cineastas recorren Colombia en moto para encontrarla y, por el camino, escuchan a militares, policías, campesinos y representantes de Naciones Unidas. El viaje se convierte en un retrato íntimo de un país que busca memoria y paz.",
        "screenings": []
    },
    {
        "id": "el-aleteo-de-las-libelulas-2026",
        "title": "El aleteo de las libélulas",
        "originalTitle": "El aleteo de las libélulas",
        "poster": "images/el-aleteo-de-las-libelulas.jpg",
        "director": "Fernando Martín Pérez",
        "cast": [],
        "year": 2026,
        "duration": 65,
        "country": "España",
        "genres": [
            "Documental",
            "Cine social",
            "Derechos humanos"
        ],
        "synopsis": "Personas que conviven con la ELA y sus familias abren las puertas de su día a día en un retrato íntimo sobre la fortaleza, el amor y la dignidad. Sus protagonistas comparten con un grupo de adolescentes lo que la enfermedad les ha enseñado: valorar el tiempo, aceptar lo que no se puede cambiar y entender el miedo como un estado de ánimo.",
        "screenings": []
    },
    {
        "id": "mitologia-de-barrio-quien-vio-los-templos-caer-2024-2025",
        "title": "Mitología de barrio + Quién vio los templos caer",
        "originalTitle": "Mitología de barrio + Quién vio los templos caer",
        "poster": "images/mitologia-de-barrio-quien-vio-los-templos-caer.jpg",
        "director": "Antonio Llamas, Alejandro Pérez Castellanos, Jorge Rojas, Lucía Selva",
        "cast": [],
        "year": 2025,
        "duration": 142,
        "country": "España",
        "genres": [
            "Documental",
            "Cine experimental",
            "Cine social"
        ],
        "synopsis": "Las ciudades, lejos de retóricas tradicionalistas, identitarias, exotizantes o romantizadoras, son espacios para el control y la dominación. «Quién vio los templos caer» y «Mitología de barrio» son dos películas realizadas en paralelo que proponen un visionado conjunto como una sesión continua para vislumbrar un diagnóstico de nuestro tiempo urbano.",
        "screenings": []
    },
    {
        "id": "mecenaten-2026",
        "title": "Mecenaten",
        "originalTitle": "The Patron",
        "poster": "images/mecenaten.jpg",
        "director": "Julia Thelin",
        "cast": [
            "Carla Sehn",
            "Maxwell Cunningham",
            "Lucas Lynggaard Tønnesen"
        ],
        "year": 2026,
        "duration": 100,
        "country": "Suecia",
        "genres": [
            "Drama",
            "Thriller",
            "Cine de autor"
        ],
        "synopsis": "La suplantación de identidad puede ser muy adictiva. Una limpiadora sueña con una vida más emocionante. Una noche, se hace pasar por mecenas de arte y atrae a dos estudiantes de arte a la casa vacía de su empleadora. Embriagada por su posición de poder, se deja arrastrar cada vez más por el engaño. Pero el juego, aparentemente inocente, pronto corre el riesgo de tener graves consecuencias.",
        "screenings": []
    },
    {
        "id": "sangre-facil-1984",
        "title": "Sangre fácil",
        "originalTitle": "Blood Simple",
        "poster": "images/sangre-facil.jpg",
        "director": "Joel Coen, Ethan Coen",
        "cast": [
            "John Getz",
            "Frances McDormand",
            "Dan Hedaya",
            "M. Emmet Walsh",
            "Samm-Art Williams"
        ],
        "year": 1984,
        "duration": 99,
        "country": "Estados Unidos",
        "genres": [
            "Thriller",
            "Cine negro",
            "Cine clásico"
        ],
        "synopsis": "En un polvoriento pueblo de Texas, un celoso dueño de un bar descubre que su mujer mantiene una relación con uno de sus camareros. Decide entonces contratar a un sádico detective privado para que los asesine a ambos. Sin embargo, en el mundo de los hermanos Coen nada sale según lo previsto, y una cadena de equívocos, dobles intenciones y mala fortuna desata una espiral de violencia y suspense claustrofóbico.",
        "screenings": []
    },
    {
        "id": "vlad-el-principe-de-la-oscuridad-2000",
        "title": "Vlad, el príncipe de la oscuridad",
        "originalTitle": "Dark Prince: The True Story of Dracula",
        "poster": "images/vlad-el-principe-de-la-oscuridad.jpg",
        "director": "Joe Chappelle",
        "cast": [
            "Rudolf Martin",
            "Jane March",
            "Christopher Brand",
            "Peter Weller",
            "Roger Daltrey"
        ],
        "year": 2000,
        "duration": 92,
        "country": "Estados Unidos",
        "genres": [
            "Terror",
            "Drama histórico",
            "Biopic"
        ],
        "synopsis": "La verdadera historia de Vlad el Empalador, el príncipe rumano de Valaquia cuya legendaria y implacable brutalidad sirvió de inspiración para dar forma al mito literario de Drácula. Una mirada cruda a las intrigas políticas, las guerras y los fantasmas que rodearon su turbulenta vida en el siglo XV.",
        "screenings": []
    },
    {
        "id": "very-bad-things-1998",
        "title": "Very Bad Things",
        "originalTitle": "Very Bad Things",
        "poster": "images/very-bad-things.jpg",
        "director": "Peter Berg",
        "cast": [
            "Jon Favreau",
            "Christian Slater",
            "Cameron Diaz",
            "Daniel Stern",
            "Jeremy Piven",
            "Jeanne Tripplehorn"
        ],
        "year": 1998,
        "duration": 100,
        "country": "Estados Unidos",
        "genres": [
            "Comedia negra",
            "Thriller",
            "Sátira"
        ],
        "synopsis": "Un grupo de amigos viaja a Las Vegas para celebrar la despedida de soltero de Kyle. La fiesta se desmadra cuando una stripper muere accidentalmente en la habitación del hotel tras una broma pesada. En lugar de avisar a la policía, deciden enterrar el cuerpo en el desierto y guardar el secreto a toda costa. Sin embargo, la culpa, el pánico y las ambiciones desmedidas de algunos de ellos convertirán sus vidas en una auténtica pesadilla con toques de humor negro implacable.",
        "screenings": []
    },
    {
        "id": "the-end-of-the-tour-2015",
        "title": "The end of the tour",
        "originalTitle": "The End of the Tour",
        "poster": "images/the-end-of-the-tour.jpg",
        "director": "James Ponsoldt",
        "cast": [
            "Jesse Eisenberg",
            "Jason Segel",
            "Anna Chlumsky",
            "Joan Cusack",
            "Mamie Gummer"
        ],
        "year": 2015,
        "duration": 106,
        "country": "Estados Unidos",
        "genres": [
            "Drama",
            "Biopic",
            "Cine independiente"
        ],
        "synopsis": "En 1996, poco después de la publicación de la monumental novela «La broma infinita» (Infinite Jest), el periodista de la revista Rolling Stone David Lipsky acompaña al escritor David Foster Wallace durante los últimos días de su gira de promoción. A lo largo del viaje en coche, ambos mantienen largas, profundas y reveladoras conversaciones sobre la fama, la depresión, la literatura y el sentido de la vida. Sesión especial doble con presentación y coloquio con SoyUnaPringada en Embajadores Río.",
        "screenings": []
    },
    {
        "id": "jujutsu-kaisen-0-2021",
        "title": "Jujutsu Kaisen 0: La película",
        "originalTitle": "Gekijô-ban Jujutsu Kaisen 0",
        "poster": "images/jujutsu-kaisen-0.jpg",
        "director": "Sunghoo Park",
        "cast": [
            "Chinatsu Akasaki",
            "Aya Endô",
            "Kana Hanazawa",
            "Show Hayami",
            "Yu Hayashi",
            "Satoshi Hino",
            "Marina Inoue",
            "Shizuka Itô"
        ],
        "year": 2021,
        "duration": 105,
        "country": "Japón",
        "genres": [
            "Animación",
            "Acción",
            "Fantasía",
            "Anime"
        ],
        "synopsis": "Yuta Okkotsu es un chico de instituto bastante nervioso con un grave problema: su amiga Rika se ha convertido en una maldición y no le deja a solas. Ya que Rika no es una maldición ordinaria, capta la atención de Satoru Gojo, un profesor del Instituto de Hechicería de Tokio, donde los exorcistas aprenden a combatir a las maldiciones. Gojo convence a Yuta para enrolarse en la academia... ¿Podrá aprender Yuta a controlar a la maldición que le atormenta? Precuela de la serie anime «Jujutsu Kaisen».",
        "screenings": [

        ]
    },
    {
        "id": "la-ley-del-silencio-1954",
        "title": "La ley del silencio",
        "originalTitle": "On the Waterfront",
        "poster": "images/la-ley-del-silencio.jpg",
        "director": "Elia Kazan",
        "cast": [
            "Marlon Brando",
            "Eva Marie Saint",
            "Karl Malden",
            "Lee J. Cobb"
        ],
        "year": 1954,
        "duration": 108,
        "country": "Estados Unidos",
        "genres": [
            "Cine clásico",
            "Drama",
            "Cine negro"
        ],
        "synopsis": "Terry Malloy es un estibador portuario y antiguo boxeador fracasado que trabaja para Johnny Friendly, un corrupto jefe mafioso que controla el sindicato del puerto. Cuando Terry se enamora de Edie Doyle, la hermana de un hombre asesinado por los matones del sindicato por intentar denunciar la corrupción, experimenta una profunda crisis de conciencia. Dividido entre la lealtad al código del silencio y su deseo de justicia, Terry tendrá que decidir si se atreve a testificar.",
        "screenings": []
    },
    {
        "id": "sospecha-1941",
        "title": "Sospecha",
        "originalTitle": "Suspicion",
        "poster": "images/sospecha.jpg",
        "director": "Alfred Hitchcock",
        "cast": [
            "Cary Grant",
            "Joan Fontaine",
            "Cedric Hardwicke",
            "Nigel Bruce"
        ],
        "year": 1941,
        "duration": 99,
        "country": "Estados Unidos",
        "genres": [
            "Cine clásico",
            "Thriller psicológico",
            "Suspense"
        ],
        "synopsis": "Lina McLaidlaw es una joven formal, rica y tímida que se casa impulsivamente con Johnnie Aysgarth, un hombre encantador, seductor y refinado pero totalmente irresponsable y sin un céntimo. Poco después de la boda, Lina empieza a descubrir la verdadera naturaleza de su marido —llena de mentiras, deudas y negocios turbios— y, llevada por una creciente y angustiosa paranoia, comienza a sospechar que Johnnie planea asesinarla para quedarse con su herencia.",
        "screenings": []
    },
    {
        "id": "todo-sobre-mi-madre-1999",
        "title": "Todo sobre mi madre",
        "originalTitle": "Todo sobre mi madre",
        "poster": "images/todo-sobre-mi-madre.jpg",
        "director": "Pedro Almodóvar",
        "cast": [
            "Cecilia Roth",
            "Marisa Paredes",
            "Penélope Cruz",
            "Antonia San Juan"
        ],
        "year": 1999,
        "duration": 101,
        "country": "España",
        "genres": [
            "Drama",
            "Cine español",
            "Cine de autor"
        ],
        "synopsis": "Manuela es una enfermera madrileña que pierde a su único hijo, Esteban, el día en que cumple 17 años, atropellado al intentar conseguir el autógrafo de la actriz Huma Rojo. Destrozada por el dolor, Manuela decide viajar a Barcelona en busca del padre del muchacho, un hombre que ahora se identifica como Lola. En su camino, se reencuentra con viejas conocidas y forma una nueva y heterogénea familia elegida compuesta por una monja idealista, una gran actriz teatral y unas mujeres que luchan por salir adelante en los márgenes de la sociedad.",
        "screenings": []
    },
    {
        "id": "dersu-uzala-1975",
        "title": "Dersu Uzala (El cazador)",
        "originalTitle": "Дерсу Узала",
        "poster": "images/dersu-uzala.jpg",
        "director": "Akira Kurosawa",
        "cast": [
            "Maksim Munzuk",
            "Yuri Solomin",
            "Svetlana Danilchenko",
            "Suimenkul Chokmorov"
        ],
        "year": 1975,
        "duration": 144,
        "country": "Unión Soviética, Japón",
        "genres": [
            "Aventura",
            "Drama",
            "Cine clásico",
            "Naturaleza"
        ],
        "synopsis": "A principios del siglo XX, un explorador y topógrafo ruso del ejército imperial es enviado a realizar un reconocimiento geográfico en la inhóspita y salvaje región de Sikhote-Alín, en Siberia oriental. Durante la expedición, el grupo conoce a Dersu Uzala, un cazador nombrosa nativo de la taiga que vive en total armonía con la naturaleza. A través de los ojos de Dersu, el capitán y sus hombres aprenden a sobrevivir y a comprender la inmensidad y el espíritu del bosque, forjando una profunda e inolvidable amistad que cruza las fronteras del tiempo y la civilización.",
        "screenings": []
    },
    {
        "id": "erase-una-vez-en-hollywood-2019",
        "title": "Érase una vez en... Hollywood",
        "originalTitle": "Once Upon a Time... in Hollywood",
        "poster": "images/erase-una-vez-en-hollywood.jpg",
        "director": "Quentin Tarantino",
        "cast": [
            "Leonardo DiCaprio",
            "Brad Pitt",
            "Margot Robbie",
            "Al Pacino"
        ],
        "year": 2019,
        "duration": 161,
        "country": "Estados Unidos, Reino Unido, China",
        "genres": [
            "Comedia dramática",
            "Cine dentro del cine",
            "Años 60"
        ],
        "synopsis": "Los Ángeles, 1969. Rick Dalton, una otrora estrella de la televisión western que atraviesa horas bajas, y Cliff Booth, su fiel doble de acción y mejor amigo, intentan abrirse camino en una industria cinematográfica que cambia a velocidad de vértigo y que ya apenas reconocen. Paralelamente, Rick vive muy cerca de la prometedora actriz Sharon Tate y del director Roman Polanski, en una época marcada por el fin de una era dorada y la sombra de la familia Manson.",
        "screenings": []
    },
    {
        "id": "incendies-2010",
        "title": "Incendies",
        "originalTitle": "Incendies",
        "poster": "images/incendies.jpg",
        "director": "Denis Villeneuve",
        "cast": [
            "Lubna Azabal",
            "Mélissa Désormeaux-Poulin",
            "Maxim Gaudette",
            "Rémy Girard"
        ],
        "year": 2010,
        "duration": 131,
        "country": "Canadá, Francia",
        "genres": [
            "Drama",
            "Cine bélico",
            "Misterio"
        ],
        "synopsis": "Tras la muerte de su madre, Nawal Marwan, los mellizos Jeanne y Simon reciben un extraño testamento con dos sobres sellados que deben entregar: uno a un padre al que creían muerto y otro a un hermano cuya existencia desconocían. Para cumplir la última voluntad de su madre, Jeanne viaja a Oriente Medio para desenterrar un pasado marcado por la guerra civil, el dolor y el silencio, descubriendo una historia familiar de una fuerza devastadora.",
        "screenings": []
    },
    {
        "id": "telefono-rojo-volamos-hacia-moscu-1964",
        "title": "¿Teléfono rojo? Volamos hacia Moscú",
        "originalTitle": "Dr. Strangelove or: How I Learned to Stop Worrying and Love the Bomb",
        "poster": "images/telefono-rojo-volamos-hacia-moscu.jpg",
        "director": "Stanley Kubrick",
        "cast": [
            "Peter Sellers",
            "George C. Scott",
            "Sterling Hayden",
            "Slim Pickens"
        ],
        "year": 1964,
        "duration": 95,
        "country": "Reino Unido, Estados Unidos",
        "genres": [
            "Comedia negra",
            "Sátira",
            "Cine clásico"
        ],
        "synopsis": "Un general estadounidense desquiciado y anticomunista ordena por iniciativa propia que un escuadrón de bombarderos nucleares ataque la Unión Soviética, convencido de que los comunistas están corrompiendo los 'fluidos vitales' de América. Al enterarse de la inminente catástrofe, el presidente de los Estados Unidos convoca de urgencia a sus asesores en la Sala de Guerra del Pentágono —incluido el excéntrico científico nazi Dr. Strangelove—, mientras intenta contactar desesperadamente con el líder soviético para evitar una aniquilación nuclear accidental.",
        "screenings": []
    },
    {
        "id": "cine-a-ciegas-2026",
        "title": "Cine a ciegas",
        "originalTitle": "Cine a ciegas",
        "poster": "images/cine-a-ciegas.jpg",
        "director": "Varios / Sorpresa",
        "cast": [],
        "year": 2026,
        "duration": 120,
        "country": "España",
        "genres": [
            "Cine a ciegas",
            "Evento especial",
            "Sorpresa"
        ],
        "synopsis": "¿Recuerdas aquel día que fuiste al cine sin saber qué película ibas a ver? Al final resultó ser una que jamás has podido olvidar. Queremos proponerte una cita a ciegas con el cine, una película de la que no sepas nada de nada, ni siquiera su título. Una experiencia en la que vas a depositar tu confianza en nosotrxs viendo una película de próximo estreno o un gran clásico contemporáneo o antiguo. ¿Te atreves?",
        "screenings": []
    },
    {
        "id": "warren-sonbert-sesion-especial-1967-1997",
        "title": "The Tenth Legion / Whiplash / Noblesse Oblige",
        "originalTitle": "The Tenth Legion / Whiplash / Noblesse Oblige",
        "poster": "images/warren-sonbert-shorts.jpg",
        "director": "Warren Sonbert",
        "cast": [],
        "year": 1997,
        "duration": 75,
        "country": "Estados Unidos",
        "genres": [
            "Cine experimental",
            "Documental",
            "Vanguardia"
        ],
        "synopsis": "Programa triple de cortometrajes de Warren Sonbert en formato original de 16 mm. Incluye «The Tenth Legion» (1967, 30 min), que recorre la cotidianidad y el ocio de los jóvenes neoyorquinos con elegancia coreográfica; «Whiplash» (1995-1997, 20 min), materializada póstumamente por Jeff Scher con un sorprendente cambio de ritmo en el montaje; y «Noblesse Oblige» (1981, 25 min), una espectacular composición asociativa sobre las protestas tras los asesinatos de George Moscone y Harvey Milk, introduciendo una dimensión políticamente explícita.",
        "screenings": []
    },
    {
        "id": "warren-sonbert-sesion-2-1966-1989",
        "title": "Hall of Mirrors / The Tuxedo Theatre / Friendly Witness",
        "originalTitle": "Hall of Mirrors / The Tuxedo Theatre / Friendly Witness",
        "poster": "images/warren-sonbert-shorts-2.jpg",
        "director": "Warren Sonbert",
        "cast": [],
        "year": 1989,
        "duration": 50,
        "country": "Estados Unidos",
        "genres": [
            "Cine experimental",
            "Cortometrajes",
            "Vanguardia"
        ],
        "synopsis": "Nuevo programa de cortometrajes de Warren Sonbert en formato original de 16 mm. Incluye «Hall of Mirrors» (1966, 7 min), con retratos de las superestrellas warholianas Rene Ricard y Gerard Malanga; «The Tuxedo Theatre» (1968, 21 min), considerada la primera puesta en práctica de su original estilo de montaje asociativo; y «Friendly Witness» (1989, 22 min), un tour de force pletórico que sintetiza su repertorio formal, poético y temático a partir de imágenes de toda su filmografía anterior.",
        "screenings": []
    },
    {
        "id": "blue-heron-2026",
        "title": "Blue Heron",
        "originalTitle": "Blue Heron",
        "poster": "images/blue-heron.jpg",
        "director": "Sophy Romvari",
        "cast": [
            "Eylul Guven",
            "Amy Zimmer",
            "Iringó Réti",
            "Ádám Tompa",
            "Edik Beddoes"
        ],
        "year": 2026,
        "duration": 91,
        "country": "Hungría, Canadá",
        "genres": [
            "Drama",
            "Cine independiente",
            "Drama familiar"
        ],
        "synopsis": "A finales de los años 90, Sasha, una niña de ocho años, y su familia se mudan a una nueva casa en la isla de Vancouver. Esta nueva vida se verá afectada por el comportamiento cada vez más impredecible de Jeremy, el hijo mayor. Desesperados, sus padres se enfrentarán a una decisión complicada.",
        "screenings": [
            {
                "cinema": "Sala Equis",
                "date": "2026-12-11",
                "time": "18:00"
            }
        ]
    },
    {
        "id": "nosferatu-cine-con-piano-1922",
        "title": "Nosferatu (Cine con piano en directo)",
        "originalTitle": "Nosferatu, eine Symphonie des Grauens",
        "poster": "images/nosferatu.jpg",
        "director": "F.W. Murnau",
        "cast": [
            "Max Schreck",
            "Gustav von Wangenheim",
            "Greta Schröder",
            "Alexander Granach"
        ],
        "year": 1922,
        "duration": 94,
        "country": "Alemania",
        "genres": [
            "Cine clásico",
            "Terror",
            "Cine mudo",
            "Cine con música en directo"
        ],
        "synopsis": "Año 1838. En la ciudad de Wisborg viven felices el joven Hutter y su mujer Ellen, hasta que el oscuro agente inmobiliario Knock decide enviar a Hutter a Transilvania para cerrar un negocio con el conde Orlok. Una vez en el castillo, Hutter descubre que el conde es, en realidad, un vampiro. Al verle partir hacia su nuevo hogar, Hutter teme por Ellen.",
        "screenings": []
    },
    {
        "id": "tokyo-godfathers-2003",
        "title": "Tokyo Godfathers",
        "originalTitle": "Tokyo Godfathers",
        "poster": "images/tokyo-godfathers.jpg",
        "director": "Satoshi Kon",
        "cast": [
            "Toru Emori",
            "Yoshiaki Umegaki",
            "Aya Okamoto"
        ],
        "year": 2003,
        "duration": 92,
        "country": "Japón",
        "genres": [
            "Animación",
            "Comedia",
            "Drama",
            "Aventura",
            "Cine de culto"
        ],
        "synopsis": "En pleno invierno en Tokio, tres personas sin hogar —Gin, un alcohólico cascarrabias; Hana, una mujer trans que antaño fue corista; y Miyuki, una joven que huyó de su casa— rebuscan en la basura durante la Nochebuena. Inesperadamente, encuentran a un bebé abandonado entre los desperdicios junto a una nota y algunas pistas sobre su madre. Deciden entonces emprender una delirante y entrañable aventura por toda la ciudad para encontrar a los padres de la criatura, enfrentándose en el camino a los fantasmas de su propio pasado.",
        "screenings": []
    },
    {
        "id": "fanny-y-alexander-1982",
        "title": "Fanny y Alexander",
        "originalTitle": "Fanny och Alexander",
        "poster": "images/fanny-y-alexander.jpg",
        "director": "Ingmar Bergman",
        "cast": [
            "Bertil Guve",
            "Pernilla Allwin",
            "Ewa Fröling",
            "Jan Malmsjö"
        ],
        "year": 1982,
        "duration": 188,
        "country": "Suecia, Francia, Alemania Occidental",
        "genres": [
            "Drama",
            "Fantasía",
            "Cine clásico",
            "Cine de autor"
        ],
        "synopsis": "En la Upsala de principios del siglo XX, los hermanos Fanny y Alexander Ekdahl viven felices en el seno de una gran, teatral y acomodada familia dirigida por la matriarca Helena. Sin embargo, tras la repentina muerte de su padre, su madre Emilie contrae matrimonio con un austero, rígido y puritano obispo. Los niños se mudan a la sombriza residencia episcopal, donde el férreo control y los castigos del padrastro sumergen sus vidas en una pesadilla de la que intentarán escapar con la ayuda de la magia y el amor de los suyos.",
        "screenings": [
            {
                "cinema": "Cineteca Madrid",
                "date": "2027-01-02",
                "time": "20:00"
            }
        ]
    },
    {
        "id": "sesion-cortometrajes-terror-renoir-2026",
        "title": "Sesión de cortometrajes de terror",
        "originalTitle": "Sesión de cortometrajes de terror",
        "poster": "images/cortos-terror-renoir.jpg",
        "director": "Lucas Paulino, Nacho Solana, Raúl Monje, Raúl Cerezo, Carlos Moriana, Kiko Prada, Pablo S. Pastor",
        "cast": [
            "Beatriz Martínez",
            "José Luis Palacios"
        ],
        "year": 2026,
        "duration": 80,
        "country": "España",
        "genres": [
            "Terror",
            "Cortometrajes",
            "Cine español",
            "Coloquio"
        ],
        "synopsis": "Los Cines Renoir Princesa se suman al apoyo al cine español y al cortometraje con una sesión especial de terror compuesta por seis obras: «El cuento» de Lucas Paulino, «Tenéis que verlo» de Nacho Solana, «Hopes» de Raúl Monje, «Tinieblas» de Raúl Cerezo y Carlos Moriana, «The Call» de Kiko Prada y «Bye Bye Baby» de Pablo S. Pastor. Al finalizar la proyección, la sesión incluye un coloquio y análisis con el público y los equipos de los directores, presentado por Beatriz Martínez y José Luis Palacios (JL&BEA).",
        "screenings": []
    },
    {
        "id": "panico-en-el-hospital-1994",
        "title": "Pánico en el hospital",
        "originalTitle": "Mortal Fear",
        "poster": "images/panico-en-el-hospital.jpg",
        "director": "Larry Shaw",
        "cast": [
            "Joanna Kerns",
            "Gregory Harrison",
            "Max Gail",
            "Tobin Bell",
            "Katherine LaNasa"
        ],
        "year": 1994,
        "duration": 86,
        "country": "Estados Unidos",
        "genres": [
            "Thriller",
            "Suspense",
            "Telefilm / Intriga médica"
        ],
        "synopsis": "Basada en la novela de Robin Cook. La doctora Jennifer Kessler comienza a investigar una extraña y alarmante serie de muertes repentinas e inexplicables de pacientes en su hospital. Su búsqueda de la verdad la sumerge en una peligrosa red de investigación médica secreta, conspiraciones y ambición desmedida, convirtiéndola en el objetivo a batir mientras intenta frenar una catástrofe.",
        "screenings": []
    },
    {
        "id": "formula-for-death-1995",
        "title": "Formula for Death",
        "originalTitle": "Critical Choices",
        "poster": "images/formula-for-death.jpg",
        "director": "Donald Wrye",
        "cast": [
            "Betty Buckley",
            "Bridget Fonda",
            "Mili Avital",
            "Kathleen Chalfant"
        ],
        "year": 1995,
        "duration": 90,
        "country": "Estados Unidos",
        "genres": [
            "Thriller",
            "Suspense",
            "Drama médico"
        ],
        "synopsis": "Un intenso drama de suspense médico que explora dilemas éticos y conspiraciones en el ámbito de la salud, donde las decisiones críticas de los profesionales médicos se cruzan con intereses ocultos y situaciones límite.",
        "screenings": []
    },
    {
        "id": "chungking-express-1994",
        "title": "Chungking Express",
        "originalTitle": "Chung Hing Sam Lam",
        "poster": "images/chungking-express.jpg",
        "director": "Wong Kar-wai",
        "cast": [
            "Brigitte Lin",
            "Takeshi Kaneshiro",
            "Tony Leung Chiu-wai",
            "Faye Wong"
        ],
        "year": 1994,
        "duration": 102,
        "country": "Hong Kong",
        "genres": [
            "Romance",
            "Drama",
            "Cine independiente",
            "Cine asiático"
        ],
        "synopsis": "Dos historias de amor paralelas ambientadas en el bullicioso y melancólico distrito de Tsim Sha Tsui, en Hong Kong. La primera sigue a un joven policía obsesionado con su expareja que conoce a una misteriosa mujer fatal con peluca rubia y gabardina. La segunda se centra en otro apático agente de policía cuya novia azafata le ha dejado, y cuya vida da un giro cuando una peculiar y alegre empleada de un puesto de comida rápida se obsesiona discretamente con él, colándose clandestinamente en su apartamento.",
        "screenings": [
            {
                "cinema": "Cines Embajadores",
                "date": "2026-12-14",
                "time": "18:00",
                "version": "Embajadores Río"
            }
        ]
    },
    {
        "id": "lawrence-de-arabia-1962",
        "title": "Lawrence de Arabia",
        "originalTitle": "Lawrence of Arabia",
        "poster": "images/lawrence-de-arabia.jpg",
        "director": "David Lean",
        "cast": [
            "Peter O'Toole",
            "Alec Guinness",
            "Anthony Quinn",
            "Jack Hawkins",
            "Omar Sharif"
        ],
        "year": 1962,
        "duration": 227,
        "country": "Reino Unido",
        "genres": [
            "Cine clásico",
            "Aventura",
            "Drama",
            "Cine bélico"
        ],
        "synopsis": "Durante la Primera Guerra Mundial, el coronel británico T.E. Lawrence es enviado a Arabia por sus superiores para evaluar las posibilidades del líder árabe Faisal en su revuelta contra el Imperio otomano. Dotado de un profundo conocimiento de la cultura y el desierto beduino, Lawrence logra unificar a las tribus árabes dispersas, conduciéndolas a través de campañas militares imposibles y cruzando el implacable desierto de Nefud para tomar puertos estratégicos. Sin embargo, a medida que avanza la guerra y la política internacional interfiere, Lawrence experimenta una profunda transformación personal y una trágica pérdida de ideales.",
        "screenings": []
    },
    {
        "id": "alien-el-octavo-pasajero-1979",
        "title": "Alien, el octavo pasajero",
        "originalTitle": "Alien",
        "poster": "images/alien.jpg",
        "director": "Ridley Scott",
        "cast": [
            "Sigourney Weaver",
            "Tom Skerritt",
            "Veronica Cartwright",
            "Harry Dean Stanton",
            "John Hurt",
            "Ian Holm",
            "Yaphet Kotto"
        ],
        "year": 1979,
        "duration": 116,
        "country": "Reino Unido, Estados Unidos",
        "genres": [
            "Ciencia ficción",
            "Terror",
            "Cine clásico"
        ],
        "synopsis": "De regreso a la Tierra, la nave de carga comercial Nostromo intercepta una transmisión de socorro desconocida procedente de un planeta cercano y desolado. Siguiendo las directrices de la compañía, la tripulación decide investigar el origen de la señal. Durante la exploración, uno de los tripulantes es atacado por una extraña criatura con forma de parásito que se adhiere a su rostro. Aunque inicialmente parece recuperarse, un terrorífico organismo alienígena estalla de su pecho durante una comida, sembrando el pánico y convirtiendo la nave en una trampa mortal claustrofóbica donde nadie está a salvo.",
        "screenings": []
    },
    {
        "id": "esencia-de-mujer-1992",
        "title": "Esencia de mujer",
        "originalTitle": "Scent of a Woman",
        "poster": "images/esencia-de-mujer.jpg",
        "director": "Martin Brest",
        "cast": [
            "Al Pacino",
            "Chris O'Donnell",
            "James Rebhorn",
            "Philip Seymour Hoffman",
            "Gabrielle Anwar"
        ],
        "year": 1992,
        "duration": 156,
        "country": "Estados Unidos",
        "genres": [
            "Drama",
            "Cine clásico",
            "Comedia dramática"
        ],
        "synopsis": "Frank Slade es un malhumorado coronel en la reserva del ejército norteamericano, retirado tras sufrir un accidente que le dejó ciego. Durante el fin de semana de Acción de Gracias, el joven estudiante Charlie Simms, contratado por la familia de Slade, se queda en su casa para servirle de lazarillo y procurar que no beba mucho. Pero Frank tiene otros planes: viajar a Nueva York para disfrutar por todo lo alto de un fin de semana inolvidable. Remake de la aclamada película italiana «Profumo di donna» (1974).",
        "screenings": []
    },
    {
        "id": "my-fair-lady-1964",
        "title": "My Fair Lady",
        "originalTitle": "My Fair Lady",
        "poster": "images/my-fair-lady.jpg",
        "director": "George Cukor",
        "cast": [
            "Audrey Hepburn",
            "Rex Harrison",
            "Stanley Holloway",
            "Wilfrid Hyde-White",
            "Gladys Cooper"
        ],
        "year": 1964,
        "duration": 170,
        "country": "Estados Unidos",
        "genres": [
            "Musical",
            "Cine clásico",
            "Comedia romántica",
            "Drama romántico"
        ],
        "synopsis": "Versión cinematográfica del mito de Pigmalión, inspirada en la obra teatral homónima del escritor irlandés G.B. Shaw. En una lluviosa noche de 1912, el excéntrico y snob lingüista Henry Higgins conoce a Eliza Doolittle, una harapienta y ordinaria vendedora de violetas. El vulgar lenguaje de la florista despierta tanto su interés que hace una arriesgada apuesta con su amigo el coronel Pickering: se compromete a enseñarle a hablar correctamente el inglés y a hacerla pasar por una dama de la alta sociedad en un plazo de seis meses.",
        "screenings": []
    },
    {
        "id": "muerte-entre-las-flores-1990",
        "title": "Muerte entre las flores",
        "originalTitle": "Miller's Crossing",
        "poster": "images/muerte-entre-las-flores.jpg",
        "director": "Joel Coen",
        "cast": [
            "Gabriel Byrne",
            "Marcia Gay Harden",
            "John Turturro",
            "Jon Polito",
            "Albert Finney",
            "J.E. Freeman"
        ],
        "year": 1990,
        "duration": 115,
        "country": "Estados Unidos",
        "genres": [
            "Cine negro",
            "Thriller",
            "Crimen",
            "Cine clásico"
        ],
        "synopsis": "Durante la época de la Ley Seca, Leo es el capo irlandés que controla una ciudad norteamericana gracias a su astucia y a la ayuda de su mano derecha y consejero, Tom Reagan. Sin embargo, la frágil paz entre bandas se tambalea cuando Leo y Tom se disputan los favores de la misma mujer, la enigmática Verna, y estalla una guerra abierta contra el clan del gánster italiano Johnny Caspar. En medio de un laberinto de dobles juegos, chantajes y lealtades cruzadas, Tom tendrá que caminar por la cuerda floja para sobrevivir.",
        "screenings": []
    },
    {
        "id": "salvar-al-soldado-ryan-1998",
        "title": "Salvar al soldado Ryan",
        "originalTitle": "Saving Private Ryan",
        "poster": "images/salvar-al-soldado-ryan.jpg",
        "director": "Steven Spielberg",
        "cast": [
            "Tom Hanks",
            "Edward Burns",
            "Matt Damon",
            "Tom Sizemore",
            "Barry Pepper",
            "Vin Diesel",
            "Giovanni Ribisi",
            "Jeremy Davies"
        ],
        "year": 1998,
        "duration": 169,
        "country": "Estados Unidos",
        "genres": [
            "Cine bélico",
            "Drama",
            "Acción",
            "Cine clásico"
        ],
        "synopsis": "June de 1944, desembarco de Normandía. Tras la sangrienta toma de la playa de Omaha, al capitán John Miller se le encomienda una peligrosa misión especial junto a su escuadrón: adentrarse en territorio enemigo en Francia para buscar al soldado James Ryan, cuyos tres hermanos han muerto en combate en el frente. El alto mando militar ha decidido licenciar al último superviviente de la familia para enviarlo de vuelta a casa con su madre. Mientras avanzan por los campos franceses asolados por la guerra, los soldados comienzan a cuestionarse el sentido de arriesgar sus propias vidas para salvar la de un solo hombre.",
        "screenings": [
            {
                "cinema": "Cines Embajadores",
                "date": "2026-12-13",
                "time": "12:00"
            }
        ]
    },
    {
        "id": "que-bello-es-vivir-1946",
        "title": "¡Qué bello es vivir!",
        "originalTitle": "It's a Wonderful Life",
        "poster": "images/que-bello-es-vivir.jpg",
        "director": "Frank Capra",
        "cast": [
            "James Stewart",
            "Donna Reed",
            "Lionel Barrymore",
            "Thomas Mitchell",
            "Henry Travers"
        ],
        "year": 1946,
        "duration": 130,
        "country": "Estados Unidos",
        "genres": [
            "Cine clásico",
            "Drama",
            "Fantasía",
            "Cine navideño"
        ],
        "synopsis": "Durante la Nochebuena, las súplicas y oraciones de sus seres queridos llegan al cielo en favor de George Bailey, un hombre bondadoso y generoso que ha dedicado toda su vida a ayudar a los habitantes de Bedford Falls, pero que se encuentra al borde del abismo y de la desesperación tras una terrible crisis económica y personal. Para evitar que cometa una locura, Clarence, un ángel de la guarda en prácticas que aún no ha ganado sus alas, es enviado a la Tierra con la misión de mostrarle cómo habría sido el mundo si él nunca hubiera existido.",
        "screenings": [
            {
                "cinema": "Cines Embajadores",
                "date": "2026-12-27",
                "time": "11:45"
            },
            {
                "cinema": "Cines Embajadores",
                "date": "2026-12-27",
                "time": "12:00"
            },
            {
                "cinema": "Cines Renoir",
                "date": "2026-12-15",
                "time": "20:00"
            }
        ]
    },
    {
        "id": "ya-veras-nu-pogodi-1969",
        "title": "¡Ya verás!",
        "originalTitle": "Nu, pogodi!",
        "poster": "images/ya-veras-nu-pogodi.jpg",
        "director": "Viacheslav Kotiónochkin",
        "cast": [],
        "year": 1986,
        "duration": 158,
        "country": "URSS",
        "genres": [
            "Animación",
            "Clásico",
            "Comedia",
            "Cortometrajes"
        ],
        "synopsis": "El Lobo tiene una idea fija: atrapar a la Liebre. Pero sus planes nunca salen como espera. Desde parques de atracciones y playas hasta pistas de patinaje y escenarios de circo, cada persecución se convierte en un torbellino de caídas espectaculares, disfraces, música y situaciones absurdas. Astuta, ágil y siempre un paso por delante, la Liebre logra escapar una y otra vez, mientras el Lobo se mete en líos cada vez más divertidos. Esta sesión especial reúne los 16 episodios clásicos dirigidos por Viacheslav Kotiónochkin entre 1969 y 1986.",
        "screenings": []
    },
    {
        "id": "bailar-en-la-oscuridad-2000",
        "title": "Bailar en la oscuridad",
        "originalTitle": "Dancer in the Dark",
        "poster": "images/bailar-en-la-oscuridad.jpg",
        "director": "Lars von Trier",
        "cast": [
            "Björk",
            "Catherine Deneuve",
            "David Morse",
            "Peter Stormare"
        ],
        "year": 2000,
        "duration": 140,
        "country": "Dinamarca",
        "genres": [
            "Drama",
            "Musical",
            "Cine independiente",
            "Cine de autor"
        ],
        "synopsis": "Selma, inmigrante checa y madre soltera, trabaja en la fábrica de un pueblo de los Estados Unidos. La única vía de escape a tan rutinaria vida es su pasión por la música, especialmente por las canciones y los números de baile de los musicales clásicos de Hollywood. Selma esconde un triste secreto: está perdiendo la vista, pero lo peor es que su hijo también se quedará ciego si ella no consigue, a tiempo, el dinero suficiente para que se opere.",
        "screenings": [
            {
                "cinema": "Cines Embajadores",
                "date": "2026-12-20",
                "time": "12:00"
            }
        ]
    },
    {
        "id": "un-verano-con-monica-1953",
        "title": "Un verano con Mónica",
        "originalTitle": "Sommaren med Monika",
        "poster": "images/un-verano-con-monica.jpg",
        "director": "Ingmar Bergman",
        "cast": [
            "Harriet Andersson",
            "Lars Ekborg",
            "Dagmar Ebbesen",
            "Åke Fridell",
            "Naemi Briese",
            "Åke Grönberg",
            "Sigge Fürst",
            "John Harryson"
        ],
        "year": 1953,
        "duration": 96,
        "country": "Suecia",
        "genres": [
            "Drama",
            "Romance",
            "Cine clásico",
            "Cine de autor"
        ],
        "synopsis": "Harry, un mozo de almacén de 19 años, y Mónica, una chica temperamental y rebelde de 17 que trabaja en un mercado de verduras, se conocen casualmente y se enamoran. Insatisfechos con sus vidas, se escapan de la ciudad a bordo del pequeño bote del padre de Harry y viajan por las islas del archipiélago sueco. Juntos viven un verano idílico… hasta que Mónica queda embarazada.",
        "screenings": []
    },
    {
        "id": "halloween-el-origen-2007",
        "title": "Halloween: El origen",
        "originalTitle": "Halloween",
        "poster": "images/halloween-2007.jpg",
        "director": "Rob Zombie",
        "cast": [
            "Malcolm McDowell",
            "Scout Taylor-Compton",
            "Tyler Mane",
            "Daeg Faerch",
            "Sheri Moon Zombie",
            "William Forsythe"
        ],
        "year": 2007,
        "duration": 109,
        "country": "Estados Unidos",
        "genres": [
            "Terror",
            "Slasher",
            "Remake"
        ],
        "synopsis": "Una revisión cruda y visceral del clásico de terror de John Carpenter dirigida por Rob Zombie. La película explora con mayor profundidad los oscuros y traumáticos años de infancia de Michael Myers en Haddonfield, desde su brutal asesinato en la noche de Halloween siendo un niño de diez años hasta su posterior fuga del sanatorio psiquiátrico quince años más tarde, dispuesto a regresar a casa para encontrar a su hermana pequeña.",
        "screenings": []
    },
    {
        "id": "halloween-ii-2009",
        "title": "Halloween II",
        "originalTitle": "Halloween II",
        "poster": "images/halloween-2-2009.jpg",
        "director": "Rob Zombie",
        "cast": [
            "Scout Taylor-Compton",
            "Malcolm McDowell",
            "Tyler Mane",
            "Sheri Moon Zombie",
            "Brad Dourif",
            "Danielle Harris"
        ],
        "year": 2009,
        "duration": 119,
        "country": "Estados Unidos",
        "genres": [
            "Terror",
            "Slasher",
            "Secuela"
        ],
        "synopsis": "Secuela directa de la versión de Rob Zombie. Tras los sangrientos acontecimientos de la noche de Halloween anterior, Michael Myers regresa a Haddonfield obsesionado con reunirse con su hermana Laurie Strode. Mientras Laurie intenta lidiar con el profundo trauma psicológico y las secuelas de la masacre, un nuevo ciclo de terror y violencia desmedida se desata con el misterioso y sangriento retorno del asesino enmascarado.",
        "screenings": []
    },
    {
        "id": "la-maldicion-cursed-2005",
        "title": "La maldición",
        "originalTitle": "Cursed",
        "poster": "images/la-maldicion-cursed.jpg",
        "director": "Wes Craven",
        "cast": [
            "Christina Ricci",
            "Jesse Eisenberg",
            "Joshua Jackson",
            "Judy Greer",
            "Portia de Rossi",
            "Mya"
        ],
        "year": 2005,
        "duration": 96,
        "country": "Estados Unidos",
        "genres": [
            "Terror",
            "Comedia de terror",
            "Hombres lobo"
        ],
        "synopsis": "Los Ángeles. En una noche de luna llena, algo que surge de entre las tinieblas hace que los hermanos Ellie y Jimmy Myers caigan por un barranco con su coche. Aunque logran salvar la vida, ya no volverán a ser los mismos: de repente descubren que poseen una fuerza sobrehumana, unos sentidos hiperpotenciados y que experimentan nuevos e insaciables impulsos que les obligarán a luchar contra una maldición licántropa.",
        "screenings": []
    },
    {
        "id": "la-noche-de-los-muertos-vivientes-1968",
        "title": "La noche de los muertos vivientes",
        "originalTitle": "Night of the Living Dead",
        "poster": "images/la-noche-de-los-muertos-vivientes.jpg",
        "director": "George A. Romero",
        "cast": [
            "Duane Jones",
            "Judith O'Dea",
            "Karl Hardman",
            "Marilyn Eastman",
            "Keith Wayne",
            "Kyra Schon"
        ],
        "year": 1968,
        "duration": 96,
        "country": "Estados Unidos",
        "genres": [
            "Terror",
            "Zombis",
            "Cine clásico",
            "Cine independiente"
        ],
        "synopsis": "A consecuencia de la radiación procedente de un satélite destruido en Venus, los muertos resucitan y se convierten en hambrientos zombis devoradores de carne humana. Atrapados por una aterrorizada horda de muertos vivientes, un grupo de personas muy diversas se refugia en una granja abandonada en Pensilvania. Confinados entre cuatro paredes, la tensión psicológica, el miedo y los desacuerdos internos entre los supervivientes pronto se convertirán en una amenaza tan peligrosa como los propios monstruos que acechan fuera.",
        "screenings": []
    },
    {
        "id": "sanjuro-1962",
        "title": "Sanjuro",
        "originalTitle": "Tsubaki Sanjûrô",
        "poster": "images/sanjuro.jpg",
        "director": "Akira Kurosawa",
        "cast": [
            "Toshirō Mifune",
            "Tatsuya Nakadai",
            "Keiju Kobayashi",
            "Yûzô Kayama",
            "Reiko Dan",
            "Takashi Shimura",
            "Kamatari Fujiwara"
        ],
        "year": 1962,
        "duration": 96,
        "country": "Japón",
        "genres": [
            "Acción",
            "Drama",
            "Thriller",
            "Cine clásico",
            "Jidaigeki"
        ],
        "synopsis": "En el Japón de la era Tokugawa, Sanjuro es un samurái errante y hastiado que ayuda a un grupo idealista de jóvenes guerreros a eliminar la corrupción y las malas influencias de su clan. Están enormemente superados en número, por lo que se requerirá toda la astucia, el ingenio y el imbatible arte de la espada de Sanjuro para garantizar su victoria.",
        "screenings": []
    },
    {
        "id": "cobijo-2026",
        "title": "Cobijo",
        "originalTitle": "Cobijo",
        "poster": "images/cobijo.jpg",
        "director": "Adrián Silvestre",
        "cast": [
            "Madaí",
            "Chanel",
            "Rosmer",
            "Victoria"
        ],
        "year": 2026,
        "duration": 92,
        "country": "España",
        "genres": [
            "Documental",
            "Cine queer",
            "Cine español",
            "Drama social"
        ],
        "synopsis": "Madaí, Chanel, Rosmer y Victoria son cuatro personas queer que huyeron de sus países de origen en busca de un futuro mejor en Estados Unidos. Sin embargo, sus sueños chocaron con las duras políticas migratorias y terminaron en un albergue de Guatemala, donde se vieron obligadas a reinventarse y a construir juntas una nueva idea de hogar.",
        "screenings": []
    },
    {
        "id": "les-matins-merveilleux-2026",
        "title": "Les matins merveilleux",
        "originalTitle": "Les matins merveilleux",
        "poster": "images/les-matins-merveilleux.jpg",
        "director": "Avril Besson",
        "cast": [
            "India Hair",
            "Raya Martigny",
            "Eric Cantona",
            "Mathias Minne",
            "Laure Rivaud-Pearce",
            "Jean Vincentelli"
        ],
        "year": 2026,
        "duration": 87,
        "country": "Francia",
        "genres": [
            "Comedia dramática",
            "Road movie",
            "Cine independiente"
        ],
        "synopsis": "Charlie conduce hacia el sur con una colección de viejos discos de vinilo de música disco en el maletero de su Twingo, apenas recuperándose del fallecimiento de su abuela. Lo que aún no sabe es que estos discos le traerán a la memoria los pasos de baile de su madre a Titou, un comerciante de vinos soñador y nostálgico, ni que una playa desierta del Mediterráneo será el escenario de su encuentro con Marina, quien sueña con escapar de la pizzería del pueblo.",
        "screenings": []
    },
    {
        "id": "two-mothers-meine-muetter-2007",
        "title": "Two Mothers",
        "originalTitle": "Meine Mütter – Spurensuche in Riga",
        "poster": "images/two-mothers.jpg",
        "director": "Rosa von Praunheim",
        "cast": [
            "Rosa von Praunheim"
        ],
        "year": 2007,
        "duration": 87,
        "country": "Alemania",
        "genres": [
            "Documental",
            "Cine autobiográfico",
            "Cine LGTBIQ+",
            "Cine de autor"
        ],
        "synopsis": "Cuando se enteró de que era un hijo adoptado, el cineasta Rosa von Praunheim, importante activista del movimiento gay en Alemania, emprendió la búsqueda de su madre biológica. Tras una larga investigación, averiguó que había muerto en 1946 en un hospital psiquiátrico de Berlín.",
        "screenings": []
    },
    {
        "id": "uchronia-2026",
        "title": "Uchronia",
        "originalTitle": "Uchronia",
        "poster": "images/uchronia.jpg",
        "director": "Fil Ieropoulos",
        "cast": [
            "Kristof Lamp",
            "Flomaria Papadaki",
            "Marisha Triantafyllidou",
            "Alexander Voulgaris",
            "Rea Wallden",
            "Macklin Kowal"
        ],
        "year": 2026,
        "duration": 97,
        "country": "Grecia",
        "genres": [
            "Documental",
            "Cine experimental",
            "Cine queer",
            "Ensayo"
        ],
        "synopsis": "Docu-ensayo psicodélico inspirado en el visionario poema de Arthur Rimbaud, ''Una temporada en el infierno''. El fantasma del poeta viaja a través de la historia para encontrarse con revolucionarios como Emma Goldman, David Wojnarowicz o Marsha P. Johnson, celebrando la disidencia mientras referencia el cine experimental queer del siglo XX.",
        "screenings": []
    },
    {
        "id": "cortos-nacionales-i-2026",
        "title": "Cortos Nacionales I",
        "originalTitle": "Cortos Nacionales I",
        "poster": "images/cortos-nacionales-i.jpg",
        "director": "Varios autores",
        "cast": [],
        "year": 2026,
        "duration": 74,
        "country": "España",
        "genres": [
            "Cortometrajes",
            "Cine español",
            "Drama",
            "Cine queer",
            "Cine independiente"
        ],
        "synopsis": "Programa de cortometrajes españoles que incluye: 'Onades' (Andoni Martínez, 15'), una fábula contemporánea sobre identidad y nostalgia en el Mediterráneo; 'La plaza acuática' (Teresa Carril, Diego Lillo, 22'), donde una fotógrafa descubre las historias ocultas de un pueblo navarro; 'Flotar' (Alexia Corrales, 12'), sobre los adioses y los sentimientos no confesados en un último verano juntos; 'Només el mar' (Jordi Estapé Montserrat, 16'), el viaje de vuelta a la costa catalana tras una trágica pérdida; y 'La habitación de Eva' (Daniela Rey Faraldo, 9'), una cita íntima que se complica inesperadamente.",
        "screenings": []
    },
    {
        "id": "barbara-forever-2026",
        "title": "Barbara Forever",
        "originalTitle": "Barbara Forever",
        "poster": "images/barbara-forever.jpg",
        "director": "Brydie O'Connor",
        "cast": [
            "Barbara Hammer"
        ],
        "year": 2026,
        "duration": 102,
        "country": "Estados Unidos",
        "genres": [
            "Documental",
            "Cine experimental",
            "Cine LGTBIQ+",
            "Biografía"
        ],
        "synopsis": "Conocida por su valentía, urgencia creativa y capacidad de transformar el cine, Barbara Hammer creó películas que eran extensiones de sí misma: sensuales, experimentales y abiertamente lesbianas. A partir de más de ochenta films, materiales de archivo inéditos y entrevistas en audio, este documental es un homenaje y una prolongación de su legado.",
        "screenings": []
    },
    {
        "id": "ueberleben-in-new-york-1989",
        "title": "Überleben in New York",
        "originalTitle": "Überleben in New York",
        "poster": "images/ueberleben-in-new-york.jpg",
        "director": "Rosa von Praunheim",
        "cast": [
            "Claudia",
            "Anna",
            "Ulli"
        ],
        "year": 1989,
        "duration": 90,
        "country": "Alemania",
        "genres": [
            "Documental",
            "Cine independiente",
            "Cine de autor"
        ],
        "synopsis": "Tres mujeres alemanas, Claudia, Anna y Ulli, llegan a Nueva York a principios de los años 80 e intentan hacerse un hueco en una ciudad fascinante pero implacable que atrapa a sus habitantes.",
        "screenings": []
    },
    {
        "id": "cortos-disidentes-2026",
        "title": "Cortos disidentes",
        "originalTitle": "Cortos disidentes",
        "poster": "images/cortos-disidentes.jpg",
        "director": "Varios autores",
        "cast": [],
        "year": 2026,
        "duration": 74,
        "country": "España, Francia, Brasil",
        "genres": [
            "Cortometrajes",
            "Cine LGTBIQ+",
            "Cine experimental",
            "Documental",
            "Drama"
        ],
        "synopsis": "Programa especial de cortometrajes disidentes que incluye: 'Cairo Streets' (Abdellah Taïa, 18'), una búsqueda íntima, nocturna y urgente a través de la memoria y el deseo en las calles de El Cairo en enero de 2007; 'Las Damas' (Camille Zéhenne, 19'), donde una artista residente en la Casa de Velázquez canaliza su crisis de identidad y corporalidad a través de una intensa y magnética obsesión con la Dama de Elche; 'Nos Fins Joyeuses' (La Fille Renne, Levon Babayan, 9'), un diario íntimo sobre la transición transmasculina que explora con honestidad los cambios corporales, el deseo, los miedos y el consuelo de la comunidad compartida; 'Tendrá tus ojos' (Gonzalo Cámara, 13'), un relato de suspense y tensión nocturna ambientado en una darkroom donde la búsqueda de un desconocido se convierte en una trampa de obsesión mutua; 'Les femmes en feu' (Alina Titorenko, 20'), una radiografía irónica y tierna sobre la soltería contemporánea en París y la decisión de consultar a tres brujas para descifrar el misterio del amor; y 'Morfeu e Caronte' (Luiz Ulian, 13'), una bellísima y desgarradora despedida vital donde un trío de hombres mayores queer afronta el diagnóstico de demencia de uno de ellos transformando la realidad en un último y luminoso número musical de samba.",
        "screenings": []
    },
    {
        "id": "los-dias-posibles-la-moto-2026",
        "title": "Los días posibles + La moto",
        "originalTitle": "Los días posibles + La moto",
        "poster": "images/los-dias-posibles-la-moto.jpg",
        "director": "Matteo Giampetruzzi, Rodrigo Guerrero",
        "cast": [],
        "year": 2026,
        "duration": 85,
        "country": "España, Argentina",
        "genres": [
            "Mediometraje",
            "Largometraje",
            "Cine LGTBIQ+",
            "Drama"
        ],
        "synopsis": "Sesión doble que incluye: 'La moto' (Matteo Giampetruzzi, España, 2026, 20'), un relato veraniego sobre el despertar del deseo, la atracción y los límites entre el placer y la violencia entre dos jóvenes en el sur de Italia; y 'Los días posibles' (Rodrigo Guerrero, Argentina, 2026, 65'), la primera entrega de la 'Trilogía de la ternura', que narra el emotivo reencuentro de dos amigos de la adolescencia tras más de 25 años sin contacto, iluminando los vínculos a través de pequeños gestos cotidianos.",
        "screenings": []
    },
    {
        "id": "corren-las-liebres-2026",
        "title": "Corren las liebres",
        "originalTitle": "Corren las liebres",
        "poster": "images/corren-las-liebres.jpg",
        "director": "Lorena Ros",
        "cast": [],
        "year": 2026,
        "duration": 71,
        "country": "España",
        "genres": [
            "Documental",
            "Cine español",
            "Drama social",
            "Cine LGTBIQ+"
        ],
        "synopsis": "Noa, mujer gitana trans de 48 años, intenta empezar de nuevo tras diez años de condena, y recuperar la custodia de sus hijos, tutelados por el Estado. Para lograrlo necesita una casa... y está a punto de ser desahuciada. La solidaridad, la amistad, el arte y el humor la ayudan a sobrevivir y celebrar la vida.",
        "screenings": []
    },
    {
        "id": "cortos-internacionales-i-2026",
        "title": "Cortos Internacionales I",
        "originalTitle": "Cortos Internacionales I",
        "poster": "images/cortos-internacionales-i.jpg",
        "director": "Varios autores",
        "cast": [],
        "year": 2026,
        "duration": 81,
        "country": "Francia, Turquía, China, Colombia, Reino Unido",
        "genres": [
            "Cortometrajes",
            "Cine LGTBIQ+",
            "Drama",
            "Cine internacional"
        ],
        "synopsis": "Programa internacional de cortometrajes que incluye: 'Esprits tranquilles' (Julien Lecat, Francia, 29'), un tórrido y sofocante encuentro estival en un camping durante una ola de calor, donde un adolescente solitario que se libra por poco de ahogarse entabla una conexión magnética y desafiante con un chico extraño; 'Krizalit' (Naz Tokgöz, Arantxa Ibarra, Turquía, 16'), una mirada íntima a la identidad y la pertenencia a través de la enigmática Deniz, atrapada entre la euforia de su compleja relación amorosa con otra mujer y el sentimiento constante de ser una extraña en la Turquía moderna; 'The Wind in Ash' (Sun Kun, China, 18'), un emotivo viaje de autodescubrimiento y reconciliación familiar protagonizado por una joven 'tomboy' que regresa a su ciudad natal para asistir a un funeral, transformando por completo la percepción que tiene de su madre; 'Refracción' (Isabella Palacio Mesa, Colombia, 11'), el recorrido nocturno y catártico en bicicleta por las calles de Medellín de una joven de 20 años que, tras descubrirse engañada en sus dos relaciones sentimentales simultáneas, comprende que necesita dejar de huir para encontrarse a sí misma; y 'Vocabulary' (Zhizi Hao, Reino Unido, 16'), una original y cercana aproximación a la soledad urbana y el arraigo donde un joven chino recién llegado a la gran ciudad, gay y de complexión robusta, aprende las claves del idioma inglés de un modo muy particular.",
        "screenings": []
    },
    {
        "id": "lo-que-haciamos-en-las-sombras-2026",
        "title": "Lo que hacíamos en las sombras",
        "originalTitle": "Lo que hacíamos en las sombras",
        "poster": "images/lo-que-haciamos-en-las-sombras.jpg",
        "director": "Sara Moralo",
        "cast": [],
        "year": 2026,
        "duration": 94,
        "country": "España",
        "genres": [
            "Documental",
            "Cine español",
            "Cine LGTBIQ+",
            "Memoria histórica",
            "Drama social"
        ],
        "synopsis": "Tras una vida de brutal represión, un grupo de ancianos LGTBIAQ+ se encuentra en un centro social de mayores especializado, donde reciben ayuda y encuentran un espacio seguro en el que relacionarse. Allí, rodeados de cuidados y comprensión, logran recuperar su dignidad y compartir las historias de un pasado vivido en la clandestinidad.",
        "screenings": []
    },
    {
        "id": "elles-2026",
        "title": "Elles",
        "originalTitle": "Elles",
        "poster": "images/elles.jpg",
        "director": "Natalia González",
        "cast": [
            "Lola"
        ],
        "year": 2026,
        "duration": 72,
        "country": "España",
        "genres": [
            "Drama",
            "Cine fantástico",
            "Cine LGTBIQ+",
            "Cine independiente",
            "Cine español"
        ],
        "synopsis": "Lola empieza su transición de género sin una red que la entienda. Una travesti le ayudará a buscar su sitio en una mágica comunidad trans y no binarie donde ciertas hormonas producen metamorfosis animales. Esta ópera prima es una película autofinanciada y producida por un equipo íntegramente compuesto por personas LGTBIQ+.",
        "screenings": []
    },
    {
        "id": "a-paixao-segundo-ghb-a-cupula-dos-prazeres-2026",
        "title": "A Paixão Segundo G.H.B. + A Cúpula dos Prazeres",
        "originalTitle": "A Paixão Segundo G.H.B. + A Cúpula dos Prazeres",
        "poster": "images/a-paixao-segundo-ghb-a-cupula-dos-prazeres.jpg",
        "director": "Valter Pereira, Gustavo Vinagre, Vinícius Couto",
        "cast": [],
        "year": 2026,
        "duration": 109,
        "country": "Brasil",
        "genres": [
            "Mediometraje",
            "Largometraje",
            "Cine LGTBIQ+",
            "Cine experimental",
            "Drama"
        ],
        "synopsis": "Sesión doble brasileña que incluye: 'A Cúpula dos Prazeres' (Valter Pereira, Brasil, 2026, 17'), donde Ruan sigue a un hombre extraño por las calles del centro de São Paulo hasta un baño público, adentrándose en un viaje onírico de placer y descubrimiento; y 'A Paixão Segundo G.H.B.' (Gustavo Vinagre, Vinícius Couto, Brasil, 2026, 92'), un cuento queer de realismo mágico en el que la relación de un hombre con la obra de la escritora Clarice Lispector evoluciona hacia encuentros en grupo mientras reflexiona sobre su pasado romántico y su futuro. Incluye coloquio posterior con Apoyo Positivo.",
        "screenings": []
    },
    {
        "id": "cortos-internacionales-ii-2026",
        "title": "Cortos Internacionales II",
        "originalTitle": "Cortos Internacionales II",
        "poster": "images/cortos-internacionales-ii.jpg",
        "director": "Varios autores",
        "cast": [],
        "year": 2026,
        "duration": 91,
        "country": "Alemania, Francia, Nicaragua, Paraguay, Reino Unido, Noruega",
        "genres": [
            "Cortometrajes",
            "Cine LGTBIQ+",
            "Drama",
            "Cine internacional"
        ],
        "synopsis": "Programa internacional de cortometrajes que incluye:\n\n1. Selma (Christina Maria Schmid, Alemania, 29'): el dilema de una aspirante a escritora en el Berlín de los años 30 entre la seguridad y sus convicciones lésbicas.\n\n2. Bolero Rojo (Ángel Molina, Francia-Nicaragua-Paraguay, 16'): donde una drag queen se enfrenta a sus propios miedos tras la revelación de su pareja sobre el VIH.\n\n3. Queer & Confused (Zoe Black, Reino Unido, 9'): una fría noche londinense de 1980 marcada por una audición teatral y el amor platónico entre amigos.\n\n4. Sand i tissen (Ingrid Runde Saxegaard, Noruega, 13'): una jornada de intimidad y conversaciones sobre el sexo y el amor entre una joven y su madre en una playa desierta.\n\n5. Xylella Fastidiosa (Colineau Thomas, Francia, 22'): el viaje introspectivo de un joven entre plantas y ausencias en un centro de jardinería tras sufrir 'ghosting'.",
        "screenings": []
    },
    {
        "id": "harte-roughing-it-2015",
        "title": "Härte",
        "originalTitle": "Härte",
        "poster": "images/harte.jpg",
        "director": "Rosa von Praunheim",
        "cast": [],
        "year": 2015,
        "duration": 89,
        "country": "Alemania",
        "genres": [
            "Drama",
            "Biografía",
            "Cine LGTBIQ+",
            "Cine alemán"
        ],
        "synopsis": "Un experto en karate habla sobre sus primeros años de vida, su turbulenta infancia marcada por el abuso sexual y su posterior y compleja carrera como proxeneta, en un crudo retrato de superación y trauma.",
        "screenings": []
    },
    {
        "id": "cinemania-2026",
        "title": "Cinemanía",
        "originalTitle": "Cinemanía",
        "poster": "images/cinemania.jpg",
        "director": "Marc Ferrer",
        "cast": [],
        "year": 2026,
        "duration": 101,
        "country": "España",
        "genres": [
            "Comedia",
            "Cine español",
            "Cine LGTBIQ+",
            "Cine independiente"
        ],
        "synopsis": "Un director de cine al que todo le va mal, una psicóloga obsesionada con su exnovio, una familia amenazada por una plaga de ratas, una productora con un oscuro secreto, monjas y agentes de la CIA... Cinemanía es una comedia coral sobre varios personajes que tratan de encontrar la felicidad.",
        "screenings": []
    },
    {
        "id": "a-song-without-home-2026",
        "title": "A Song Without Home",
        "originalTitle": "სიმღერა სახლის გარეშე",
        "poster": "images/a-song-without-home.jpg",
        "director": "Rati Tsiteladze",
        "cast": [
            "Adelina"
        ],
        "year": 2026,
        "duration": 75,
        "country": "Georgia",
        "genres": [
            "Documental",
            "Cine LGTBIQ+",
            "Drama social",
            "Cine internacional"
        ],
        "synopsis": "Tras haber estado once años encerrada en casa por su propia familia, Adelina, una joven trans de Georgia, huye a Viena en busca de libertad. Continuación del inolvidable corto Prisoner of Society, un duro relato que, gracias a su poesía visual y la determinada fuerza de Adelina, encuentra belleza y esperanza en las situaciones más difíciles.",
        "screenings": []
    },
    {
        "id": "una-historia-verdadera-1999",
        "title": "Una historia verdadera",
        "originalTitle": "The Straight Story",
        "poster": "images/una-historia-verdadera.jpg",
        "director": "David Lynch",
        "cast": [
            "Richard Farnsworth",
            "Sissy Spacek",
            "Harry Dean Stanton"
        ],
        "year": 1999,
        "duration": 111,
        "country": "Estados Unidos",
        "genres": [
            "Drama",
            "Cine independiente",
            "Basado en hechos reales",
            "Road movie"
        ],
        "synopsis": "Alvin Straight (Richard Farnsworth) es un achacoso anciano que vive en Iowa con una hija discapacitada (Sissy Spacek). Además de sufrir un enfisema y pérdida de visión, tiene graves problemas de cadera que casi le impiden permanecer de pie. Cuando recibe la noticia de que su hermano Lyle, con el que está enemistado desde hace diez años, ha sufrido un infarto, a pesar de su precario estado de salud, decide ir a verlo a Wisconsin. Para ello tendrá que recorrer unos 500 kilómetros, y lo hace en el único medio de transporte del que dispone: una máquina cortacésped.",
        "screenings": []
    },
    {
        "id": "inocencia-interrumpida-1999",
        "title": "Inocencia interrumpida",
        "originalTitle": "Girl, Interrupted",
        "poster": "images/inocencia-interrumpida.jpg",
        "director": "James Mangold",
        "cast": [
            "Winona Ryder",
            "Angelina Jolie",
            "Clea DuVall",
            "Brittany Murphy",
            "Elisabeth Moss",
            "Vanessa Redgrave",
            "Whoopi Goldberg"
        ],
        "year": 1999,
        "duration": 127,
        "country": "Estados Unidos",
        "genres": [
            "Drama",
            "Drama psicológico",
            "Basado en hechos reales"
        ],
        "synopsis": "Año 1967. Susanna Kaysen, como la mayoría de las chicas de su edad, se siente confusa, insegura y lucha por entender el mundo que la rodea. Tras diagnosticarle un trastorno de la personalidad, su psiquiatra decide ingresarla en el Hospital Claymoore. Allí, Susanna conoce a Lisa, Georgina, Polly y Janet, un grupo de chicas inadaptadas con las que entabla una estrecha amistad y que, además, le muestran el camino para encontrarse a sí misma.",
        "screenings": []
    },
    {
        "id": "llueve-sobre-babel-2026",
        "title": "Llueve sobre Babel",
        "originalTitle": "Llueve sobre Babel",
        "poster": "images/llueve-sobre-babel.jpg",
        "director": "Gala del Sol",
        "cast": [
            "Celina Biurrun"
        ],
        "year": 2026,
        "duration": 90,
        "country": "España",
        "genres": [
            "Cine fantástico",
            "Drama",
            "Cine LGTBIQ+",
            "Cine español"
        ],
        "synopsis": "Un grupo de inadaptados se reúne en Babel, un legendario bar de mala muerte que hace las veces de purgatorio, donde preside La Flaca, la Parca de la ciudad. Aquí, las almas se juegan años de sus vidas con ella, atreviéndose a burlar a la mismísima Muerte. La sesión especial del 9 de noviembre incluye un coloquio posterior con la directora Gala del Sol y la actriz Celina Biurrun.",
        "screenings": []
    },
    {
        "id": "perugino-el-renacimiento-eterno-2023",
        "title": "Perugino. El Renacimiento eterno",
        "originalTitle": "Perugino. Rinascimento immortale",
        "poster": "images/perugino-el-renacimiento-eterno.jpg",
        "director": "Giovanni Piscaglia",
        "cast": [
            "Marco Bocci",
            "Franco Cardini",
            "Franco Farinelli",
            "Emanuela Ferretti",
            "Veruska Picchiarelli",
            "Marco Pierini",
            "Virgilio Sieni"
        ],
        "year": 2023,
        "duration": 82,
        "country": "Italia",
        "genres": [
            "Documental",
            "Arte",
            "Biografía"
        ],
        "synopsis": "Documental que narra la evolución de Perugino a caballo entre la arquitectura de Piero della Francesca y su aprendizaje en el taller de Verrocchio en Florencia. La película busca devolver al artista al lugar que le corresponde en la historia del arte con motivo del 500 aniversario de su muerte, mostrando además la creación de dos salas dedicadas a su obra en la Galería Nacional de Umbría y el proceso de restauración de sus pinturas.",
        "screenings": []
    },
    {
        "id": "la-carn-2025",
        "title": "La Carn",
        "originalTitle": "La Carn",
        "poster": "images/la-carn.jpg",
        "director": "Joan Porcel",
        "cast": [
            "Lluís Garau"
        ],
        "year": 2025,
        "duration": 83,
        "country": "España",
        "genres": [
            "Drama",
            "Cine experimental",
            "Cine independiente",
            "Cine LGTBIQ+"
        ],
        "synopsis": "Lluís Garau, un joven bailarín, crea una performance inspirada en una plataforma que conecta aleatoriamente a desconocidos a través de videollamadas. Pero cuando su vida online y su vida real comienzan a entrelazarse, los límites entre lo virtual y lo tangible se difuminan, dejando una huella irreversible en su obra final: La Carn.",
        "screenings": []
    },
    {
        "id": "sesion-de-cine-y-vih-2026",
        "title": "Sesión de cine y VIH",
        "originalTitle": "Sesión de cine y VIH",
        "poster": "images/sesion-cine-y-vih.jpg",
        "director": "Varios autores",
        "cast": [],
        "year": 2026,
        "duration": 76,
        "country": "Canadá, Francia, España, Filipinas",
        "genres": [
            "Cortometrajes",
            "Documental",
            "Cine LGTBIQ+",
            "Cine social"
        ],
        "synopsis": "Programa especial de cortometrajes sobre cine y VIH que incluye: 'Eroded' (Diego Abbati, Canadá, 17'), un recorrido por la memoria y el arte ante la desaparición de una histórica playa queer en Toronto; 'Amours Chimiques' (Claudia BB, Francia, 26'), un seguimiento íntimo a Corentin Hennebert mientras dirige una obra de teatro inspirada en su pasado vinculado al chemsex; y piezas de ficción y concienciación como 'La evidencia' (serie Indetectables, Apoyo Positivo, 5'), 'Baby, Proyect Red Ribbon' (Vicks, Filipinas, 4'), 'Siempre que lo cuento' (serie Indetectables, Apoyo Positivo, 6'), 'Yo también' (serie Indetectables, Apoyo Positivo, 16') y la píldora documental 'Estigma' (Fast-Track Jerez, 2').",
        "screenings": []
    },
    {
        "id": "un-hombre-en-un-puente-2026",
        "title": "Un hombre en un puente",
        "originalTitle": "Un hombre en un puente",
        "poster": "images/un-hombre-en-un-puente.jpg",
        "director": "David Martin de los Santos",
        "cast": [
            "Roger Casamajor",
            "Belén Cuesta",
            "Juanfra Juárez",
            "Font García",
            "Nidia Bermejo"
        ],
        "year": 2026,
        "duration": 117,
        "country": "España",
        "genres": [
            "Drama",
            "Cine independiente"
        ],
        "synopsis": "Andrés, un hombre de mediana edad, atraviesa una crisis vital acentuada por su fracaso profesional. Tras quedarse sin hogar y verse obligado a dormir en su coche, regresa a su pueblo natal después de muchos años. Entre reencuentros con amores del pasado, amistades de la adolescencia y conflictos familiares sin resolver, Andrés oculta su realidad mientras busca un refugio desde el que rehacer su vida.",
        "screenings": []
    },
    {
        "id": "ghost-in-the-machine-2026",
        "title": "Ghost in the Machine",
        "originalTitle": "Ghost in the Machine",
        "poster": "images/ghost-in-the-machine.jpg",
        "director": "Valerie Veatch",
        "cast": [],
        "year": 2026,
        "duration": 110,
        "country": "Estados Unidos",
        "genres": [
            "Documental",
            "Cine experimental",
            "Cine independiente"
        ],
        "synopsis": "Ghost in the Machine es un fascinante documental de investigación que expone la historia oculta de la inteligencia artificial, no como un sistema neutral de algoritmos, sino como una tecnología moldeada por el racismo, la misoginia, la eugenesia y estructuras de poder arraigadas. Estructurado en ocho capítulos, analiza quién construyó estos sistemas, qué valores codifican y a quién benefician realmente.",
        "screenings": []
    },
    {
        "id": "cuento-de-verano-2025",
        "title": "Cuento de verano",
        "originalTitle": "Cuento de verano",
        "poster": "images/cuento-de-verano.jpg",
        "director": "Matías Szulanski",
        "cast": [
            "Fabián Arenillas",
            "Inés Urdinez",
            "Anamá Ferreira",
            "Lara Szlain"
        ],
        "year": 2025,
        "duration": 79,
        "country": "Argentina",
        "genres": [
            "Comedia",
            "Drama",
            "Cine independiente"
        ],
        "synopsis": "Jorge, un ejecutivo tosco y caótico del distrito financiero de Buenos Aires que ha quemado todos sus puentes personales, sufre un infarto casi mortal que lo impulsa a intentar convertirse en un hombre mejor —o al menos aparentarlo— para recuperar la confianza de su hija distanciada. Impulsado por la culpa, la comida basura y decisiones cuestionables, demostrará que los viejos hábitos son muy difíciles de abandonar. La sesión incluirá la proyección del cortometraje 'Vagar' (Eduardo de Armiñán, España, 15’), con la presencia de su director",
        "screenings": []
    },
    {
        "id": "los-dias-libres-2026",
        "title": "Los días libres",
        "originalTitle": "Los días libres",
        "poster": "images/los-dias-libres.jpg",
        "director": "Lucila Mariani",
        "cast": [
            "Antonia Robolini",
            "Laura Paredes",
            "Luiza Quinteiro",
            "Guillermo Berthold",
            "Jenni Merla"
        ],
        "year": 2026,
        "duration": 84,
        "country": "Argentina",
        "genres": [
            "Drama",
            "Ciencia ficción",
            "Cine independiente"
        ],
        "synopsis": "En un futuro cercano, durante unas vacaciones de verano interminables y ante la inminente llegada de un eclipse solar, Bego, de 12 años, lucha por encontrar su lugar en su familia y entre las chicas de su edad. Mientras la luna eclipsa a su entorno, Bego conoce a REN__, una amiga virtual, y a través de ella descubre el 'shifting', una práctica para acceder a otras realidades mediante sueños lúcidos. La sesión incluirá la proyección del cortometraje 'Incubo' (Chloe Cazorla, España, 2025, 12’), con la presencia de la directora",
        "screenings": []
    },
    {
        "id": "hermanas-2026",
        "title": "Hermanas",
        "originalTitle": "Hermanas",
        "poster": "images/hermanas.jpg",
        "director": "Ione Hernández Sáenz",
        "cast": [
            "Elena Anaya",
            "Emma Suárez",
            "Carlota Keiko",
            "Leon Martínez",
            "Josean Bengoetxea"
        ],
        "year": 2026,
        "duration": 102,
        "country": "España",
        "genres": [
            "Drama",
            "Drama social",
            "Cine independiente"
        ],
        "synopsis": "Chelo quiere divorciarse de su marido para empezar de nuevo, mientras que Marta es una periodista superada por las exigencias de su día a día y un pasado doloroso. Las vidas de ambas colisionan cuando Lucas, el hijo de 18 años de Marta, es denunciado por Chelo —su propia tía— tras ser acusado de agredir sexualmente a su prima menor de edad. Una denuncia que romperá los lazos familiares y pondrá sobre la mesa la dureza de proteger la integridad de una parte de la familia frente a la otra.",
        "screenings": []
    },
    {
        "id": "the-tree-of-knowledge-2025",
        "title": "The Tree of Knowledge",
        "originalTitle": "A Árvore do Conhecimento",
        "poster": "images/the-tree-of-knowledge.jpg",
        "director": "Eugène Green",
        "cast": [
            "Rui Pedro Silva",
            "Ana Moreira",
            "Diogo Dória",
            "João Arrais",
            "Leonor Silveira"
        ],
        "year": 2025,
        "duration": 101,
        "country": "Francia, Portugal",
        "genres": [
            "Drama",
            "Cine fantástico",
            "Cine independiente"
        ],
        "synopsis": "Gaspard, un adolescente de las afueras de Lisboa, cae en manos del Ogro, un hombre que ha hecho un pacto con el Diablo. El Ogro utiliza al muchacho para atraer turistas, a quienes transforma en animales y luego asesina. Gaspard escapa con un burro y un perro al que ha llegado a querer, y en una mansión encantada se encuentra con el espíritu de la reina D. Maria I. La sesión incluye la proyección del cortometraje 'Parque Automotor' (Diego Cendra, Perú-España, 2025, 17') con presencia de su director.",
        "screenings": []
    },
    {
        "id": "calada-2025",
        "title": "Calada",
        "originalTitle": "Calada",
        "poster": "images/calada.jpg",
        "director": "Beatriz Freire, Adán Aliaga",
        "cast": [
            "Beatriz Freire"
        ],
        "year": 2025,
        "duration": 94,
        "country": "España",
        "genres": [
            "Documental",
            "Cine independiente"
        ],
        "synopsis": "María ha tenido una revelación que le ha cambiado la vida. Se obsesiona con la tejeduría tradicional y comienza un particular viaje, visitando diferentes tejedoras en Galicia y Portugal, con el objetivo de conocer los secretos de esta labor artesanal que ella quiere dar a conocer a todo el mundo. Descubrirá que los hilos de la tejeduría lo conectan todo, todo son códigos que se pueden tejer.",
        "screenings": []
    },
    {
        "id": "filipinana-2026",
        "title": "Filipiñana",
        "originalTitle": "Filipiñana",
        "poster": "images/filipinana.jpg",
        "director": "Rafael Manuel",
        "cast": [
            "Jorybell Agoto",
            "Teroy Guzman",
            "Angeli Bayani",
            "Agot Isidro"
        ],
        "year": 2026,
        "duration": 100,
        "country": "Filipinas",
        "genres": [
            "Drama",
            "Cine independiente"
        ],
        "synopsis": "En medio de un calor sofocante y una sequía generalizada, Isabel, una joven ilocana de 17 años, trabaja en un lujoso club de campo a las afueras de Manila preparando pelotas de golf para hombres influyentes. Al intentar devolver un palo extraviado a su director, Isabel se adentra en los rincones más exclusivos del complejo, descubriendo las violentas verdades ocultas tras sus impolutas instalaciones.",
        "screenings": []
    },
    {
        "id": "las-mantis-2026",
        "title": "Las mantis",
        "originalTitle": "Las mantis",
        "poster": "images/las-mantis.jpg",
        "director": "Dídac Gimeno",
        "cast": [
            "Venecia Franco",
            "Iván García",
            "Maria Caballero",
            "Ruth Díaz",
            "José Luis García-Pérez"
        ],
        "year": 2026,
        "duration": 102,
        "country": "Argentina, España",
        "genres": [
            "Drama",
            "Cine fantástico",
            "Cine independiente"
        ],
        "synopsis": "Aitana es una niña de trece años que pasará el verano en casa de su tío en el pueblo tras la muerte de su madre. Allí conoce a su primo Lope, un chico introvertido obsesionado con los insectos y los fantasmas, y a Cecilia, una misteriosa niña muda que ayuda en la casa. A través de juegos escalofriantes y escapadas al bosque, los primos reviven un verano en el que dejan atrás la infancia y se convierten en niños salvajes, mientras Aitana comprende la muerte de su madre gracias al espíritu guía conocido como el Dios del bosque.",
        "screenings": []
    },
    {
        "id": "hoxe-e-o-resto-do-mundo-2026",
        "title": "Hoxe e o resto do mundo",
        "originalTitle": "Hoxe e o resto do mundo",
        "poster": "images/hoxe-e-o-resto-do-mundo.jpg",
        "director": "Cecilia Díaz Betz",
        "cast": [
            "Isaac Díaz Pardo",
            "Mimina Arias de Castro"
        ],
        "year": 2026,
        "duration": 93,
        "country": "España",
        "genres": [
            "Documental",
            "Cine independiente"
        ],
        "synopsis": "Una película que nos sumerge en el periplo vital y artístico de Isaac Díaz Pardo y Mimina Arias de Castro, fundadores del Laboratorio de Formas (Sargadelos). A través de infinidad de archivos, viajamos entre Galicia y el exilio por el arte, la memoria histórica, el diseño, la arquitectura y el pensamiento de vanguardia y, por encima de todo, el humanismo.",
        "screenings": []
    },
    {
        "id": "yastay-2026",
        "title": "Yastay",
        "originalTitle": "Yastay",
        "poster": "images/yastay.jpg",
        "director": "Paula Gaetano Adi",
        "cast": [],
        "year": 2026,
        "duration": 69,
        "country": "Argentina",
        "genres": [
            "Documental",
            "Cine experimental",
            "Cine independiente"
        ],
        "synopsis": "Dos siglos después del histórico cruce de los Andes que condujo a la liberación de Sudamérica de la colonización española, un grupo de ingenieros y arrieros andinos emprende una expedición a través de la cordillera para liberar a un robot.",
        "screenings": []
    },
    {
        "id": "la-gran-fiesta-del-cine-2026",
        "title": "La gran fiesta del cine",
        "originalTitle": "La gran fiesta del cine",
        "poster": "images/la-gran-fiesta-del-cine.jpg",
        "director": "Toni Agustí, María S. Torregrosa",
        "cast": [
            "Marta Belenguer",
            "Amparo Fernández",
            "Carlos Gorbe",
            "Lorena López",
            "Carles Sanjaime"
        ],
        "year": 2026,
        "duration": 82,
        "country": "España",
        "genres": [
            "Comedia",
            "Drama",
            "Cine independiente"
        ],
        "synopsis": "Cinco años después de rodar una película experimental sin presupuesto, el equipo de artistas y técnicos se reúne para celebrar su inesperado éxito y decidir qué hacer con los beneficios generados en salas y plataformas.",
        "screenings": []
    },
    {
        "id": "la-muerte-de-dracula-2026",
        "title": "La muerte de Drácula",
        "originalTitle": "La muerte de Drácula",
        "poster": "images/la-muerte-de-dracula.jpg",
        "director": "Burnin’ Percebes (Fernando Martínez y Juan González)",
        "cast": [
            "Javier Botet",
            "Laura Weissmahr",
            "Anna Herms",
            "David Pantaleón",
            "Pol Cortecans"
        ],
        "year": 2026,
        "duration": 64,
        "country": "España",
        "genres": [
            "Comedia",
            "Cine fantástico",
            "Cine independiente"
        ],
        "synopsis": "Mina está enferma y, al intentar ganar dinero vendiendo su sangre, conoce a Drácula. Juntos recorren la ciudad de noche compartiendo confesiones en una última jornada donde él busca el fin de su condena y ella escapar de la muerte. Sin embargo, Mina descubre que el vampiro encarna siglos de violencia y un patriarcado en ruinas, viendo en su transformación la oportunidad de acabar con el viejo monstruo y representar un mito renovado. La sesión incluirá la proyección del cortometraje 'Ultra Todo' (Marina Maesso, Casandra Macías Gago, España, 15').",
        "screenings": []
    },
    {
        "id": "un-eclipse-y-el-caos-2025",
        "title": "Un eclipse y el caos",
        "originalTitle": "Un eclipse y el caos",
        "poster": "images/un-eclipse-y-el-caos.jpg",
        "director": "Dubi Cano, Samantha Cabrera",
        "cast": [],
        "year": 2025,
        "duration": 70,
        "country": "Chile",
        "genres": [
            "Documental",
            "Cine experimental",
            "Cine independiente"
        ],
        "synopsis": "En medio de la noche, las directoras se adentran en un bosque oscuro donde unas risas infantiles las conducen hacia el día. Tras los juegos de los niños en la naturaleza, un presagio de la abuela se cumple con un eclipse total de sol y un incendio. Poco después llega el confinamiento por el COVID-19, sumergiendo a los menores en pantallas. Un segundo sueño de la abuela y la llegada de la primavera rompen el ciclo oscuro, celebrando el regreso de la luz y la persistencia intacta de la infancia.",
        "screenings": []
    },
    {
        "id": "simulacro-2026",
        "title": "Simulacro",
        "originalTitle": "Simulacro",
        "poster": "images/simulacro.jpg",
        "director": "Nitya López Saitua",
        "cast": [
            "Miguel Garcés",
            "Iraia Elias",
            "Nitya López Saitua"
        ],
        "year": 2026,
        "duration": 73,
        "country": "España",
        "genres": [
            "Documental",
            "Cine experimental",
            "Cine independiente"
        ],
        "synopsis": "Un director regresa a la casa de su infancia para recrear, con actores, la discusión que provocó la ruptura de sus padres cuando él tenía cuatro años. A través de la improvisación y un rodaje que revela su propio artificio, construye recuerdos a los que nunca tuvo acceso. Pero a medida que repite la escena, las indicaciones se vuelven inestables y la frontera entre reconstrucción y deseo comienza a desdibujarse.",
        "screenings": []
    },
    {
        "id": "cristina-y-los-otros-mundos-2026",
        "title": "Cristina y Los otros mundos",
        "originalTitle": "Cristina y Los otros mundos",
        "poster": "images/cristina-y-los-otros-mundos.jpg",
        "director": "Cristina Andreu",
        "cast": [
            "Cristina Fernández Cubas"
        ],
        "year": 2026,
        "duration": 45,
        "country": "España",
        "genres": [
            "Documental",
            "Cine independiente"
        ],
        "synopsis": "Retrato complejo, irreverente y lúcido de la escritora y periodista Cristina Fernández Cubas —Premio Nacional de Narrativa y Premio Nacional de las Letras Españolas—, una figura clave cuya trayectoria configura uno de los universos literarios más singulares de la cultura española contemporánea, defendiendo siempre la intensidad frente a la extensión.",
        "screenings": []
    },
    {
        "id": "cantics-a-la-penombra-2026",
        "title": "Càntics a la penombra",
        "originalTitle": "Càntics a la penombra",
        "poster": "images/cantics-a-la-penombra.jpg",
        "director": "Claudia Romeu",
        "cast": [],
        "year": 2026,
        "duration": 62,
        "country": "España",
        "genres": [
            "Documental",
            "Cine experimental",
            "Cine independiente"
        ],
        "synopsis": "Carme se muda a un pueblo del interior de Cataluña donde aún perdura la memoria de las mujeres ajusticiadas como brujas, que en realidad eran curanderas y parteras. A través de Joana, la niña de ocho años a la que cuida, Carme comienza a transitar umbrales invisibles mediante sueños compartidos, conectando el presente con los ecos de aquellas mujeres que caminaban hacia la resistencia y el saber colectivo.",
        "screenings": []
    },
    {
        "id": "rose-2026",
        "title": "Rose",
        "originalTitle": "Rose",
        "poster": "images/rose.jpg",
        "director": "Markus Schleinzer",
        "cast": [
            "Sandra Hüller",
            "Caro Braun",
            "Marisa Growaldt",
            "Godehard Giese",
            "Robert Gwisdek"
        ],
        "year": 2026,
        "duration": 93,
        "country": "Austria, Alemania",
        "genres": [
            "Drama",
            "Cine histórico",
            "Cine independiente"
        ],
        "synopsis": "Siglo XVII en un aislado pueblo en el corazón de Europa. La verdadera historia de una estafadora e impostora que, pese a haber nacido mujer, adoptó la apariencia de un hombre y con un nombre falso cometió toda clase de abyectas infamias.",
        "screenings": []
    },
    {
        "id": "pinito-del-oro-a-ras-de-cielo-2026",
        "title": "Pinito del Oro. A ras de cielo",
        "originalTitle": "Pinito del Oro. A ras de cielo",
        "poster": "images/pinito-del-oro-a-ras-de-cielo.jpg",
        "director": "Núria Barreiro, Pilar Ruiz",
        "cast": [
            "Pinito del Oro"
        ],
        "year": 2026,
        "duration": 60,
        "country": "España",
        "genres": [
            "Documental",
            "Cine biográfico",
            "Cine independiente"
        ],
        "synopsis": "Repaso a la trayectoria de Pinito del Oro, considerada la mejor trapecista del mundo. Desde su formación familiar en el alambre y el trapecio hasta su triunfo durante casi una década en los Estados Unidos como estrella del circo Ringling y su regreso para finalizar su carrera en el circo Price de Madrid, arriesgando la vida al actuar a más de 14 metros de altura y sin red.",
        "screenings": [
        ]
    },
    {
        "id": "pesadilla-antes-de-navidad-1993",
        "title": "Pesadilla antes de Navidad",
        "originalTitle": "The Nightmare Before Christmas",
        "poster": "images/pesadilla-antes-de-navidad.jpg",
        "director": "Henry Selick",
        "cast": [
            "Danny Elfman",
            "Chris Sarandon",
            "Catherine O'Hara",
            "William Hickey",
            "Glenn Shadix",
            "Ken Page"
        ],
        "year": 1993,
        "duration": 76,
        "country": "Estados Unidos",
        "genres": [
            "Animación",
            "Cine fantástico",
            "Musical",
            "Cine independiente"
        ],
        "synopsis": "Jack Skellington, el Rey de la Ciudad de Halloween, se aburre de hacer lo mismo año tras año. Por casualidad descubre la Ciudad de Navidad y queda tan fascinado que decide secuestrar a Santa Claus y asumir su papel para celebrar una Navidad muy particular y tétrica.",
        "screenings": [
            {
                "cinema": "Cineteca Madrid",
                "date": "2026-12-23",
                "time": "18:00"
            }
        ]
    },
    {
        "id": "cooking-up-democracy-2025",
        "title": "Cooking Up Democracy",
        "originalTitle": "Cooking Up Democracy",
        "poster": "images/cooking-up-democracy.jpg",
        "director": "Monika Treut",
        "cast": [
            "Audrey Tang",
            "Tiffany Lay",
            "Zo Lin",
            "Yo-Ling Chen",
            "Ping An Tung",
            "Tsai Cheng-Yun",
            "Brian Hioe",
            "Yi-Chien Chen",
            "Victoria Hsu"
        ],
        "year": 2025,
        "duration": 82,
        "country": "Taiwán, Estados Unidos",
        "genres": [
            "Documental",
            "Cine independiente"
        ],
        "synopsis": "En el laboratorio de la democracia digital de Taiwán, un territorio bajo amenaza geopolítica, estudiantes activistas y creadores de código abierto diseñan recetas democráticas difundidas a nivel internacional por la ministra Audrey Tang. El núcleo de la película lo conforman los artistas de la comunidad LGBTQI+ y del movimiento ecologista.",
        "screenings": []
    },
    {
        "id": "eva-2026",
        "title": "Eva",
        "originalTitle": "Eva",
        "poster": "images/eva.jpg",
        "director": "William Reyes",
        "cast": [
            "Endry Cardeño",
            "Jancel Aguilar",
            "Dennis Mencia"
        ],
        "year": 2026,
        "duration": 90,
        "country": "Honduras, Colombia",
        "genres": [
            "Drama",
            "Cine independiente"
        ],
        "synopsis": "Eva, una mujer trans, asume el cuidado de su nieta tras el repentino fallecimiento de su nuera, intentando en el proceso de duelo que su hijo conecte emocionalmente con la bebé. En medio de tensiones, reproches y silencios, madre e hijo emprenden un camino hacia la comprensión mutua y la reconstrucción del vínculo familiar.",
        "screenings": []
    },
    {
        "id": "apolo-2025",
        "title": "Apolo",
        "originalTitle": "Apolo",
        "poster": "images/apolo.jpg",
        "director": "Ísis Broken, Tainá Müller",
        "cast": [
            "Ana Celma Andrade",
            "Maria do Carmo Andrade",
            "Maricelma Andrade"
        ],
        "year": 2025,
        "duration": 83,
        "country": "Brasil",
        "genres": [
            "Drama",
            "Cine independiente"
        ],
        "synopsis": "Tras concebir un hijo de forma natural durante la pandemia de la COVID-19, una pareja transgénero emprende un viaje por Brasil en busca de una atención prenatal respetuosa y especializada.",
        "screenings": []
    },
    {
        "id": "mineshaft-the-cruising-murders-2025",
        "title": "Mineshaft: The Cruising Murders",
        "originalTitle": "Mineshaft: The Cruising Murders",
        "poster": "images/mineshaft-the-cruising-murders.jpg",
        "director": "Jeffrey Schwarz",
        "cast": [
            "Drusilla Adeline",
            "Steve Ashkinazy",
            "Adam Baran"
        ],
        "year": 2025,
        "duration": 85,
        "country": "Estados Unidos",
        "genres": [
            "Documental",
            "Cine independiente"
        ],
        "synopsis": "Un asesino en serie acecha a hombres homosexuales en el Nueva York de los años 70 mientras un periodista busca advertir a sus lectores y un famoso director de Hollywood prepara su próximo thriller. El documental desvela la controversia en torno a la realización de la película 'A la caza' (1980) de William Friedkin, las feroces protestas de la comunidad LGBTQ+ por su retrato de los bares de cuero y el brutal asesinato real del reportero de Variety Addison Verrill que inspiró la historia, difuminando los límites entre la ficción y la tragedia.",
        "screenings": []
    },
    {
        "id": "one-cut-of-the-dead-2017",
        "title": "One Cut of the Dead",
        "originalTitle": "Kamera o tomeru na!",
        "poster": "images/one-cut-of-the-dead.jpg",
        "director": "Shinichirô Ueda",
        "cast": [
            "Takayuki Hamatsu",
            "Yuzuki Akiyama",
            "Harumi Shuhama",
            "Kazuaki Nagaya",
            "Hiroshi Ichihara",
            "Manabu Hosoi",
            "Yoshiko Takehara"
        ],
        "year": 2017,
        "duration": 96,
        "country": "Japón",
        "genres": [
            "Comedia",
            "Cine fantástico",
            "Cine de terror"
        ],
        "synopsis": "Un equipo de rodaje de bajo presupuesto rueda una película de zombis en una antigua instalación militar japonesa de la Segunda Guerra Mundial. Mientras intentan sacar adelante una exigente toma continua de treinta minutos sin cortes, la situación se desborda cuando auténticos zombis irrumpen en el set de filmación.",
        "screenings": []
    },
    {
        "id": "willow-1988",
        "title": "Willow",
        "originalTitle": "Willow",
        "poster": "images/willow.jpg",
        "director": "Ron Howard",
        "cast": [
            "Warwick Davis",
            "Val Kilmer",
            "Joanne Whalley",
            "Jean Marsh",
            "Billy Barty",
            "Pat Roach",
            "Gavin Willow"
        ],
        "year": 1988,
        "duration": 126,
        "country": "Estados Unidos",
        "genres": [
            "Cine fantástico",
            "Aventuras"
        ],
        "synopsis": "Un bebé marcado por la profecía es encontrado por un pacífico campesino y aspirante a mago de la raza Nelwyn llamado Willow. Para proteger a la niña de una malvada reina oscura dispuesta a arrasar con todo, Willow emprenderá un peligroso viaje junto a un espadachín fanfarrón y un singular grupo de aliados en una inolvidable aventura de espada y brujería.",
        "screenings": []
    },
    {
        "id": "las-locas-del-obelisco-2026",
        "title": "Las locas del Obelisco",
        "originalTitle": "Las locas del Obelisco",
        "poster": "images/las-locas-del-obelisco.jpg",
        "director": "Pablo Moreno",
        "cast": [
            "Paula Iglesias",
            "Javier Godino",
            "Assumpta Serna",
            "Jasmina G. Pizarro",
            "Carmen Izquierdo",
            "Carlos Iglesias",
            "Elisa Hipólito"
        ],
        "year": 2026,
        "duration": 113,
        "country": "España",
        "genres": [
            "Drama",
            "Cine histórico",
            "Cine independiente"
        ],
        "synopsis": "A finales del siglo XIX, Teresa y Candela llegan a Madrid buscando una vida mejor, enfrentándose a la dureza de una sociedad sin recursos para las mujeres. Paralelamente, Mariana Allsopp, una joven acomodada, toma conciencia de esta realidad y, junto al sacerdote Francisco de Asís Méndez, decide ayudar a las olvidadas desafiando las convenciones de la época. Inspirada en hechos reales sobre mujeres que se atrevieron a cambiar su destino.",
        "screenings": []
    },
    {
        "id": "chicogrande-2010",
        "title": "Chicogrande",
        "originalTitle": "Chicogrande",
        "poster": "images/chicogrande.jpg",
        "director": "Felipe Cazals",
        "cast": [
            "Damián Alcázar",
            "Daniel Martínez",
            "Juan Manuel Bernal",
            "Bruno Bichir",
            "Jorge Zárate",
            "Liza Owen",
            "Patricia Reyes Spíndola"
        ],
        "year": 2010,
        "duration": 95,
        "country": "México",
        "genres": [
            "Western",
            "Drama",
            "Cine histórico",
            "Cine bélico"
        ],
        "synopsis": "Pancho Villa, tras la frustrada invasión a Columbus, se refugia herido en la sierra de Chihuahua mientras tropas carrancistas y estadounidenses inician una persecución masiva para capturarlo. Chicogrande, un joven villista, recibe el encargo de conseguir asistencia médica, arriesgando y dispuesto a sacrificar su propia vida para lograrlo.",
        "screenings": []
    },
    {
        "id": "el-tres-de-copas-1986",
        "title": "El tres de copas",
        "originalTitle": "El tres de copas",
        "poster": "images/el-tres-de-copas.jpg",
        "director": "Felipe Cazals",
        "cast": [
            "Humberto Zurita",
            "Alejandro Camacho",
            "Gabriela Roel",
            "Pedro Armendáriz hijo",
            "José Carlos Ruíz"
        ],
        "year": 1986,
        "duration": 117,
        "country": "México",
        "genres": [
            "Drama",
            "Cine histórico",
            "Cine independiente"
        ],
        "synopsis": "Una voz en off narra las andanzas de dos amigos y chinacos juaristas conocidos como 'los Güeros'. En una casa de juego compran a Casilda, una prostituta, y se la llevan con ellos a Nochistlán, Zacatecas, donde la mujer juega con el amor de ambos hasta enfrentarlos en una rivalidad que termina con la muerte de los dos.",
        "screenings": []
    },
    {
        "id": "las-poquianchis-1976",
        "title": "Las Poquianchis",
        "originalTitle": "Las Poquianchis",
        "poster": "images/las-poquianchis.jpg",
        "director": "Felipe Cazals",
        "cast": [
            "Jorge Martínez de Hoyos",
            "Diana Bracho",
            "María Rojo",
            "Ana Ofelia Murguía",
            "Leonor Llausás"
        ],
        "year": 1976,
        "duration": 110,
        "country": "México",
        "genres": [
            "Drama",
            "Cine histórico",
            "Cine de terror"
        ],
        "synopsis": "En 1950, en Guanajuato (México), tres hermanas conocidas como 'Las Poquianchis' engañaban a jóvenes de familias necesitadas prometiéndoles trabajo doméstico para secuestrarlas, someterlas a agresiones y forzarlas a la prostitución. Basada en hechos reales tras el descubrimiento de fosas con cadáveres en los prostíbulos, convirtiéndose en uno de los casos más estremecedores de la crónica negra y el abuso contra las mujeres en México.",
        "screenings": []
    },
    {
        "id": "sus-hijos-2026",
        "title": "Sus hijos",
        "originalTitle": "&Sons",
        "poster": "images/sus-hijos.jpg",
        "director": "Pablo Trapero",
        "cast": [
            "Bill Nighy",
            "Noah Jupe",
            "George MacKay",
            "Imelda Staunton",
            "Johnny Flynn"
        ],
        "year": 2026,
        "duration": 119,
        "country": "Reino Unido, Argentina, Estados Unidos",
        "genres": [
            "Drama",
            "Cine independiente"
        ],
        "synopsis": "Andrew Dyer es un autor de fama mundial, pero lleva casi veinte años sin escribir, sin salir de casa y sin dirigir la palabra ni a sus hijos mayores Richard y Jamie, ni a su exmujer. Y el motivo es Andy, el pequeño, una “sorpresa” extramatrimonial. Tras la muerte de un viejo amigo y agravado su alcoholismo, Andrew siente que su tiempo en la Tierra se está acabando y convoca a los dos mayores para reunirse con él urgentemente. Cuando llegan, lejos de buscar la reconciliación, les revela algo tan increíble que no puede ser cierto. ¿O quizá sí?",
        "screenings": []
    },
    {
        "id": "ciudadano-buelna-2013",
        "title": "Ciudadano Buelna",
        "originalTitle": "Ciudadano Buelna",
        "poster": "images/ciudadano-buelna.jpg",
        "director": "Felipe Cazals",
        "cast": [
            "Sebastián Zurita",
            "Marimar Vega",
            "Damián Alcázar",
            "Tenoch Huerta",
            "Jorge Zárate"
        ],
        "year": 2013,
        "duration": 102,
        "country": "México",
        "genres": [
            "Drama",
            "Cine histórico",
            "Cine biográfico"
        ],
        "synopsis": "Biografía de Rafael Buelna Tenorio, un joven estudiante de Derecho que se unió a la Revolución mexicana luchando junto a Pancho Villa y Emiliano Zapata por un país más justo, hasta morir en combate a los 33 años junto a su esposa María Luisa Sarria. La película rescata la figura de este héroe olvidado por el relato oficial.",
        "screenings": []
    },
    {
        "id": "los-dias-mas-oscuros-de-nosotras-2017",
        "title": "Los días más oscuros de nosotras",
        "originalTitle": "Los días más oscuros de nosotras",
        "poster": "images/los-dias-mas-oscuros-de-nosotras.jpg",
        "director": "Astrid Rondero",
        "cast": [
            "Sophie Alexander-Katz",
            "Florencia Ríos",
            "Adolfo Madera",
            "Yeray Albelda",
            "Felipe Tututi",
            "Francesco Roder"
        ],
        "year": 2017,
        "duration": 99,
        "country": "México",
        "genres": [
            "Drama",
            "Cine independiente"
        ],
        "synopsis": "Ana regresa a su ciudad natal en Tijuana después de muchos años de ausencia. Si la muerte de su hermana es sólo una memoria fragmentada, su casa de la infancia es una presencia real y conflictiva.",
        "screenings": []
    },
    {
        "id": "say-goodbye-2025",
        "title": "Say Goodbye",
        "originalTitle": "Say Goodbye",
        "poster": "images/say-goodbye.jpg",
        "director": "Paloma López Carrillo",
        "cast": [],
        "year": 2025,
        "duration": 103,
        "country": "México",
        "genres": [
            "Documental"
        ],
        "synopsis": "En la gélida extensión de las montañas de Utah, una familia llora la desaparición de su marido y padre. Rosa, Sol y el joven Javier se aferran el uno al calor del otro, su amor es una frágil llama contra la dura y silenciosa naturaleza que se cierne como un recordatorio constante de su pérdida y de las persistentes preguntas que rodean su misteriosa desaparición.",
        "screenings": []
    },
    {
        "id": "papa-melissa-2025",
        "title": "Papá Melissa",
        "originalTitle": "Papá Melissa",
        "poster": "images/papa-melissa.jpg",
        "director": "Sophia Stieglitz",
        "cast": [],
        "year": 2025,
        "duration": 102,
        "country": "México",
        "genres": [
            "Documental"
        ],
        "synopsis": "En el corazón de Ciudad de México, Melissa y Claudia, una pareja casada desde hace más de 20 años y orgullosos padres de cinco hijos, navegan por la propia versión de Melissa de la identidad de género. A través de la risa, el conflicto y el amor incondicional, desafían el pensamiento binario y abrazan el paradójico yo evolutivo de Melissa: una audaz y extraña celebración de la identidad, la resiliencia y los retos del camino para convertirse en el verdadero yo.",
        "screenings": []
    },
    {
        "id": "los-cazafantasmas-1984",
        "title": "Los cazafantasmas",
        "originalTitle": "Ghostbusters",
        "poster": "images/los-cazafantasmas.jpg",
        "director": "Ivan Reitman",
        "cast": [
            "Bill Murray",
            "Dan Aykroyd",
            "Sigourney Weaver",
            "Harold Ramis",
            "Rick Moranis",
            "Ernie Hudson"
        ],
        "year": 1984,
        "duration": 105,
        "country": "Estados Unidos",
        "genres": [
            "Comedia",
            "Fantástico",
            "Sobrenatural"
        ],
        "synopsis": "A los doctores Venkman, Stantz y Spengler, expertos en parapsicología, no les conceden una beca de investigación que habían solicitado. Al encontrarse sin trabajo, deciden fundar la empresa 'Los Cazafantasmas', dedicada a limpiar Nueva York de ectoplasmas. El aumento repentino de apariciones espectrales en la ciudad será el presagio de la llegada de un peligroso y poderoso demonio.",
        "screenings": []
    },
    {
        "id": "macario-1960",
        "title": "Macario",
        "originalTitle": "Macario",
        "poster": "images/macario.jpg",
        "director": "Roberto Gavaldón",
        "cast": [
            "Ignacio López Tarso",
            "Pina Pellicer",
            "Enrique Lucero",
            "Narciso Busquets",
            "José Dupeyrón"
        ],
        "year": 1960,
        "duration": 91,
        "country": "México",
        "genres": [
            "Drama",
            "Fantasía"
        ],
        "synopsis": "Macario, un aldeano sumamente pobre que tiene esposa y varios hijos, se dedica a vender leña en el pueblo. Harto de una vida de privaciones y apuros, manifiesta que su mayor anhelo es poder comerse él solo un pavo, sin tener que compartirlo con nadie. Su esposa, confidente de tan profundo deseo, un día roba uno de la granja de una familia rica. Cuando Macario se dispone a comérselo, Dios, el Diablo y la Muerte se le aparecen para pedirle que lo comparta.",
        "screenings": []
    },
    {
        "id": "melodia-de-arrabal-1933",
        "title": "Melodía de arrabal",
        "originalTitle": "Melodía de arrabal",
        "poster": "images/melodia-de-arrabal.jpg",
        "director": "Louis Gasnier",
        "cast": [
            "Imperio Argentina",
            "Carlos Gardel",
            "Vincent Padula"
        ],
        "year": 1933,
        "duration": 82,
        "country": "Francia",
        "genres": [
            "Cine musical",
            "Drama"
        ],
        "synopsis": "Roberto es un vividor que lleva una vida desordenada y bohemia en bares y tabernas de los barrios bajos, en donde se dedica a cantar y a jugar a las cartas, intentando embaucar a pardillos para sacar una tajada. Un día Alina, una joven profesora de piano, le oye cantar y le presenta una nueva perspectiva profesional que puede cambiar la vida de Roberto para siempre.",
        "screenings": []
    },
    {
        "id": "a-santanotte-1922",
        "title": "'A Santanotte",
        "originalTitle": "'A Santanotte",
        "poster": "images/a-santanotte.jpg",
        "director": "Elvira Notari",
        "cast": [
            "Eduardo Notari",
            "Rosè Angione",
            "Antonio Palmieri"
        ],
        "year": 1922,
        "duration": 55,
        "country": "Italia",
        "genres": [
            "Drama",
            "Cine mudo"
        ],
        "synopsis": "Una de las obras maestras del cine mudo de la pionera directora italiana Elvira Notari, ambientada en Nápoles. Nanninella está enamorada de Tore, pero su brutal y alcohólico padre no aprueba la relación, favoreciendo las pretensiones de Carluccio, quien le proporciona bebida gratis. La sesión incluye la proyección del cortometraje 'L'Italia s'è desta' (Elvira Notari, 1927) y cuenta con música en directo a cargo del pianista Marcos Ortiz Casas. Duración total de la sesión 90'.",
        "screenings": []
    },
    {
        "id": "nobleza-baturra-1935",
        "title": "Nobleza baturra",
        "originalTitle": "Nobleza baturra",
        "poster": "images/nobleza-baturra.jpg",
        "director": "Florián Rey",
        "cast": [
            "Imperio Argentina",
            "Miguel Ligero",
            "Juan de Orduña",
            "Manuel Luna",
            "Carmen Riquelme",
            "Esperanza Roy"
        ],
        "year": 1935,
        "duration": 105,
        "country": "España",
        "genres": [
            "Drama",
            "Cine musical",
            "Melodrama"
        ],
        "synopsis": "María, una honrada joven aragonesa, es calumniada falsamente por un pretendiente rechazado, lo que provoca la deshonra ante su familia y el rechazo de su amado Joaquín. Años más tarde, la verdad saldrá a la luz en un drama rural marcado por el honor, los celos y el folclore aragonés. La sesión se completa con la proyección del cortometraje 'El club de las solteras' (Fernando López Heptener, 1927), una comedia sobre un grupo de mujeres jóvenes que deciden organizar su vida al margen del matrimonio y las expectativas sociales tradicionales de los años veinte. Duración total de la sesión 130'.",
        "screenings": []
    },
    {
        "id": "marius-1931",
        "title": "Marius",
        "originalTitle": "Marius",
        "poster": "images/marius.jpg",
        "director": "Alexander Korda",
        "cast": [
            "Raimu",
            "Pierre Fresnay",
            "Orane Demazis",
            "Charpin",
            "Alida Rouffe"
        ],
        "year": 1931,
        "duration": 130,
        "country": "Francia",
        "genres": [
            "Drama",
            "Romance"
        ],
        "synopsis": "En el viejo puerto de Marsella, Marius sueña con embarcarse en un largo viaje para conocer mundo, a pesar de trabajar en el bar de su padre, César. Su profundo amor por Fanny, una joven vendedora de marisco, y el afecto de un honrado comerciante maduro que compite por su mano, crearán un intenso dilema entre la lealtad familiar, el amor y la llamada irrefrenable de la aventura marinera.",
        "screenings": []
    },
    {
        "id": "fantasia-e-surdate-1927",
        "title": "Fantasia 'e surdate",
        "originalTitle": "Fantasia 'e surdate",
        "poster": "images/fantasia-e-surdate.jpg",
        "director": "Elvira Notari",
        "cast": [
            "Eduardo Notari",
            "Geppino Jovine",
            "Lina Cipriani"
        ],
        "year": 1927,
        "duration": 35,
        "country": "Italia",
        "genres": [
            "Drama",
            "Cine mudo"
        ],
        "synopsis": "Narra la vida de varios soldados napolitanos, centrándose en sus relaciones amorosas y conflictos emocionales en el contexto de la guerra. La sesión se completa con la proyección de los cortometrajes 'Carmela, la sartina di Montesanto' (Elvira Notari, 1916), sobre una joven costurera y los conflictos de celos en el barrio de Montesanto; y el documental 'La Festa della S.S. Assunta in Avellino + La Festa della Madonna della Libera a Trevico' (Elvira Notari, 1923), centrado en procesiones y rituales religiosos populares en el sur de Italia. Además, la función cuenta con música en directo a cargo del pianista Marcos Ortiz Casas. Duración total de la sesión 61'.",
        "screenings": []
    },
    {
        "id": "la-balada-de-narayama-1958",
        "title": "La balada de Narayama",
        "originalTitle": "Narayama bushikô",
        "poster": "images/la-balada-de-narayama.jpg",
        "director": "Keisuke Kinoshita",
        "cast": [
            "Kinuyo Tanaka",
            "Teiji Takahashi",
            "Yûko Mochizuki",
            "Danjirô Miki",
            "Seiji Miyaguchi"
        ],
        "year": 1958,
        "duration": 98,
        "country": "Japón",
        "genres": [
            "Drama"
        ],
        "synopsis": "En una remota y empobrecida aldea montañosa de Japón donde escasean los alimentos, existe una severa y cruel tradición: al cumplir los setenta años, los ancianos deben ser llevados a la cima del monte Narayama para morir abandonados y así aliviar la carga de sus familias. Orin, una mujer anciana pero fuerte y de gran sabiduría, se prepara de manera voluntaria y digna para cumplir con su destino, mientras su hijo Tatsuhei se debate entre el dolor filial y el estricto cumplimiento de las implacables leyes de su comunidad.",
        "screenings": []
    },
    {
        "id": "e-piccerella-1922",
        "title": "È Piccerella",
        "originalTitle": "È Piccerella",
        "poster": "images/e-piccerella.jpg",
        "director": "Elvira Notari",
        "cast": [
            "Rosé",
            "Eduardo Notari",
            "Tina Notari"
        ],
        "year": 1922,
        "duration": 65,
        "country": "Italia",
        "genres": [
            "Drama",
            "Cine mudo"
        ],
        "synopsis": "Considerada una de las obras cumbres de la pionera directora italiana Elvira Notari, la película retrata con realismo y crudeza la vida en los barrios obreros de Nápoles. La historia sigue a una joven caprichosa y coqueta de los callejones napolitanos cuyos amoríos y rechazos desatan una red de celos, pasiones violentas y venganzas de honor en el seno de la comunidad.",
        "screenings": []
    },
    {
        "id": "shorts-for-future-un-mundo-mejor-2017-2025",
        "title": "Shorts for Future: Un mundo mejor. 2017-2025",
        "originalTitle": "Shorts for Future: Un mundo mejor",
        "poster": "images/shorts-for-future.jpg",
        "director": "Varios directores",
        "cast": [],
        "year": 2017,
        "yearText": "2017-2025",
        "duration": 90,
        "country": "Varios",
        "genres": [
            "Cortometrajes",
            "Animación",
            "Documental"
        ],
        "synopsis": "Shorts for Future propone una mirada comprometida y creativa sobre cuestiones fundamentales como el medioambiente, la diversidad y la empatía a través de una cuidada selección de cortometrajes internacionales. La sesión incluye: 'Polos opuestos' (Paloma Baeza, 2017), la historia de supervivencia y conexión inesperada entre una osa polar hambrienta en un Ártico desolado por el deshielo y un ingenuo oso pardo; 'El ciego' (Rémy Xu, 2024), donde un hombre ciego de 46 años convierte un trayecto por Burdeos en una fascinante aventura sensorial y visual; 'El verano de Eloise' (Lize Cuveele, 2025), el viaje de una niña mestiza de nueve años que aprende a querer su cabello rizado y sus raíces camerunesas; 'En la naturaleza' (Marcel Barelli, 2021), un divertido y didáctico recorrido que demuestra que la homosexualidad no es exclusiva de los seres humanos; 'Érase una vez una montaña' (Natalia Abramova, 2025), que relata cómo cambia la paz de una gran montaña tras la llegada de la humanidad; 'Cualquier árbol' (Isaac King, 2020), una reflexión animada al aire libre sobre nuestra desconexión con la naturaleza en la era de las redes sociales y los selfies a partir de un árbol muerto que se vuelve viral; y 'Ola de calor' (Fokion Xenos, 2019), un dinámico stop-motion sobre dos niños que idean cómo refrescar a todo el mundo en plena ola de calor.",
        "screenings": []
    },
    {
        "id": "locura-de-mujer-1983",
        "title": "Locura de mujer",
        "originalTitle": "Heller Wahn",
        "poster": "images/locura-de-mujer.jpg",
        "director": "Margarethe von Trotta",
        "cast": [
            "Hanna Schygulla",
            "Angela Winkler",
            "Peter Striebeck"
        ],
        "year": 1983,
        "duration": 105,
        "country": "Alemania",
        "genres": [
            "Drama"
        ],
        "synopsis": "Olga es una mujer independiente que da clases de literatura feminista y vive con una pianista de origen inmigrante. Se hará amiga de Ruth, una pintora que es todo lo contrario: casada con Franz, es retraída, tan excéntrica que parece tener algún tipo de trastorno, e incluso fantasea con el suicidio. Pero entre ambas surge una conexión profunda que incluso provocará los celos del marido de Ruth. Duración total de la sesión 125'.",
        "screenings": []
    },
    {
        "id": "honey-2025",
        "title": "Honey",
        "originalTitle": "Honey",
        "poster": "images/honey.jpg",
        "director": "Natasha Arthy",
        "cast": [
            "Selma Dali Pape",
            "Jesper Christensen",
            "Sidsel Boel Kruse",
            "Lene Maria Christensen"
        ],
        "year": 2025,
        "duration": 97,
        "country": "Dinamarca",
        "genres": [
            "Drama",
            "Infantil"
        ],
        "synopsis": "Honey es una chica de 13 años con una vida bastante ajetreada: su madre trabaja demasiado, su hermana es terca como una mula y su padre, aunque es un tipo de buen carácter, trapichea con sustancias ilegales y tiene un punto un poco rebelde. Pero lo único con lo que sueña Honey es con hacer música y entrar en el grupo de rock de su nuevo colegio. Duración total de la sesión 130'.",
        "screenings": []
    },
    {
        "id": "para-hacer-una-pelicula-solo-hace-falta-un-arma-2026",
        "title": "Para hacer una película solo hace falta un arma",
        "originalTitle": "Para hacer una película solo hace falta un arma",
        "poster": "images/para-hacer-una-pelicula-solo-hace-falta-un-arma.jpg",
        "director": "Santiago Sein",
        "cast": [],
        "year": 2026,
        "duration": 146,
        "country": "Argentina",
        "genres": [
            "Documental"
        ],
        "synopsis": "A mediados de la década del 70, los primeros estudiantes de cine de la Universidad de Córdoba son perseguidos y sus películas destruidas por integrantes de las fuerzas armadas. 50 años después, en un viejo depósito de la ciudad universitaria, aparecen decenas de latas con material fílmico. Entre los rollos de película, mezclados con cortos de ficción y ocultos bajo otro nombre, hay una serie de registros documentales con manifestaciones populares y escenas de represión de los años 70. Sus autores son tres jóvenes realizadores, dos de ellos franceses, que abandonaron el cine de ficción para dedicarse al documental político y la militancia revolucionaria. Pero la intervención militar en la universidad y la aparición de un extraño personaje ligado al destino de las películas, nos revelan el final abrupto y violento de los sueños de una generación de cineastas. Duración total de la sesión 170'.",
        "screenings": []
    },
    {
        "id": "5-es-el-numero-perfecto-2019",
        "title": "5 es el número perfecto",
        "originalTitle": "5 è il numero perfetto",
        "poster": "images/5-es-el-numero-perfecto.jpg",
        "director": "Igor Tuveri",
        "cast": [
            "Toni Servillo",
            "Valeria Golino",
            "Carlo Buccirosso",
            "Iaia Forte",
            "Gianfelice Imparato"
        ],
        "year": 2019,
        "duration": 107,
        "country": "Italia",
        "genres": [
            "Crimen",
            "Thriller",
            "Drama"
        ],
        "synopsis": "Nápoles, años 70. Peppino Lo Cicero, sicario retirado de la Camorra, ha cedido el oficio a su único hijo, Nino. Cuando este es asesinado, el viejo pistolero vuelve a la acción junto a su compinche Totò y a Rita, su amor de siempre, y desata una espiral de venganzas y traiciones entre los clanes.",
        "screenings": []
    },
    {
        "id": "mburucuya-cuadros-de-la-naturaleza-1992",
        "title": "Mburucuyá, cuadros de la naturaleza",
        "originalTitle": "Mburucuyá, cuadros de la naturaleza",
        "poster": "images/mburucuya-cuadros-de-la-naturaleza.jpg",
        "director": "Jorge Acha",
        "cast": [],
        "year": 1992,
        "duration": 95,
        "country": "Argentina",
        "genres": [
            "Documental",
            "Experimental"
        ],
        "synopsis": "El viaje que en 1799 emprendieron el prusiano Alexander von Humboldt y el francés Aimée Bonpland, junto con tres indígenas de la cuenca del Orinoco, y que quedó recogido en el libro “El viaje a las regiones equinoccionales del Nuevo Continente” es el origen de esta película póstuma de Jorge Acha. En ella pretende capturar la esencia de los colores y los sonidos expresados en los escritos del científico germano. Estamos ante un viaje que contrapone el cientifismo racional con el animismo que caracteriza a las tradiciones del pueblo indígena yaruro. La sesión se completa con la proyección del cortometraje 'Ceniza verde' (Pablo Mazzolo, 2018), que recuerda el trágico suicidio colectivo de las etnias Henia y Kamiare en el cerro Colchiqui tras la llegada de los españoles en 1575. Duración total de la sesión 105'.",
        "screenings": []
    },
    {
        "id": "el-adios-de-un-hijo-1944",
        "title": "El adiós de un hijo",
        "originalTitle": "Rikugun",
        "poster": "images/el-adios-de-un-hijo.jpg",
        "director": "Keisuke Kinoshita",
        "cast": [
            "Ken Uehara",
            "Kinuyo Tanaka",
            "Chûichirô Kawamura",
            "Yôko Katsuragi",
            "Haruko Sugimura"
        ],
        "year": 1944,
        "duration": 90,
        "country": "Japón",
        "genres": [
            "Drama",
            "Bélico"
        ],
        "synopsis": "Crónica de tres generaciones de una familia de Kyushu y de su relación con el ejército, desde mediados del siglo XIX hasta la guerra en China. El último de la saga, Shintaro, es un muchacho enfermizo al que sus padres se empeñan en fortalecer para que pueda ser soldado y cumplir con la tradición familiar.",
        "screenings": []
    },
    {
        "id": "polvo-seran-2024",
        "title": "Polvo serán",
        "originalTitle": "Polvo serán",
        "poster": "images/polvo-seran.jpg",
        "director": "Carlos Marqués Marcet",
        "cast": [
            "Ángela Molina",
            "Alfredo Castro",
            "Mónica Almirall",
            "Patricia Bargalló",
            "Albert Prat"
        ],
        "year": 2024,
        "duration": 106,
        "country": "España",
        "genres": [
            "Drama",
            "Romance"
        ],
        "synopsis": "Claudia recibe un desolador diagnóstico de tumor cerebral. Decidirá entonces marchar a Suiza para decidir allí cuándo y cómo acabar su vida con la ayuda de una clínica de suicidio asistido. Su marido Flavio le apoya implicándose incluso personalmente. Pero antes deciden comunicar la noticia a sus familiares. Duración total de la sesión 140'.",
        "screenings": []
    },
    {
        "id": "fin-de-jornada-1939",
        "title": "Fin de jornada",
        "originalTitle": "La fin du jour",
        "poster": "images/fin-de-jornada.jpg",
        "director": "Julien Duvivier",
        "cast": [
            "Victor Francen",
            "Michel Simon",
            "Harry Baur",
            "Louis Jouvet",
            "Madeleine Ozeray"
        ],
        "year": 1939,
        "duration": 99,
        "country": "Francia",
        "genres": [
            "Drama"
        ],
        "synopsis": "Un grupo de actores y actrices con escasos recursos viven en una residencia de ancianos. Allí suelen comentar sucesos del pasado, sus grandes éxitos y los momentos de gloria de sus carreras interpretativas. Cuando llega allí el actor Raphael Saint-Clair, que tuvo un gran prestigio en el pasado, surgirán entre los residentes rivalidades, celos y envidias de antaño.",
        "screenings": []
    },
    {
        "id": "la-mujer-y-el-pelele-1929",
        "title": "La mujer y el pelele",
        "originalTitle": "La femme et le pantin",
        "poster": "images/la-mujer-y-el-pelele.jpg",
        "director": "Jacques de Baroncelli",
        "cast": [
            "Conchita Montenegro",
            "Raymond Destac",
            "Henri Lévêque"
        ],
        "year": 1929,
        "duration": 110,
        "country": "Francia",
        "genres": [
            "Drama",
            "Cine mudo"
        ],
        "synopsis": "El rico Don Mateo ayuda a Conchita, una jovencita que se encuentra en apuros durante un viaje en tren. Conchita visitará más tarde a Don Mateo en su palacio de Sevilla. El hombre se enamora de la jovencita, pero éste juega con él y acabará marchándose con un puñado de dinero. Más tarde se volverán a encontrar cuando ella trabaja en un cabaret de dudosa reputación.",
        "screenings": []
    },
    {
        "id": "crazy-stop-motion-2014-2016",
        "title": "Crazy Stop Motion",
        "originalTitle": "Crazy Stop Motion",
        "poster": "images/crazy-stop-motion.jpg",
        "director": "Varios directores",
        "cast": [],
        "year": 2016,
        "yearText": "2014-2026",
        "country": "Varios",
        "genres": [
            "Cortometrajes",
            "Animación"
        ],
        "synopsis": "Crazy Stop Motion reúne una selección de obras excepcionales que exploran la magia del stop motion desde diversas perspectivas. A través de técnicas como la plastilina, el papel o los elementos naturales, esta muestra invita a recorrer universos rebosantes de creatividad y humor y delicadas fábulas sobre la convivencia y las emociones humanas a través de una cuidada selección de cortometrajes internacionales que incluye: 'La chica que lloraba perlas' (Chris Lavis, Maciek Szczerbowski, 2025), una fábula sobre amor y codicia en Montreal; 'A solas en el ascensor' (Anastasia Papadopoulou, 2021), una mirada al comportamiento humano en un espacio reducido; 'El pequeño y el gigante' (Isabela Costa, 2025), un viaje postapocalíptico de amistad entre un hámster y una criatura vegetal; 'Una puntada a tiempo' (Francisco Javier María, Pep Suriñach, 2026), una reflexión sobre los cánones de belleza y la identidad; 'Gemelos en la panadería' (Mari Miyazawa, 2014), un mágico secreto en una panadería japonesa; 'Fuego en el bolsillo' (Janka Feiner, 2026), una aventura combinada con hongos reales en crecimiento; 'Banco' (Rich Webber, 2020), una cómica disputa con humor mordaz sobre el egoísmo; y 'Matilda y la cabeza de repuesto' (Ignas Meilünas, 2020), la historia de una niña que adquiere una segunda cabeza para acumular más conocimientos. Duración total de la sesión 90'.",
        "screenings": []
    },
    {
        "id": "nouvelle-vague-1990",
        "title": "Nouvelle vague",
        "originalTitle": "Nouvelle vague",
        "poster": "images/nouvelle-vague.jpg",
        "director": "Jean-Luc Godard",
        "cast": [
            "Alain Delon",
            "Domiziana Giordano",
            "Jacques Dacqmine"
        ],
        "year": 1990,
        "duration": 90,
        "country": "Francia",
        "genres": [
            "Drama"
        ],
        "synopsis": "Una condesa italiana heredera de un gran imperio industrial, Elena Torlato-Favrini, se hace amante de Roger, un hombre que ha encontrado por casualidad. Sin embargo, este morirá ahogado sin el auxilio de Elena. Tiempo después el hermano de Roger, Richard, conocerá a Elena y la chantajeará con un escándalo para entrar en sus negocios.",
        "screenings": []
    },
    {
        "id": "dialogando-con-la-vida-2022",
        "title": "Dialogando con la vida",
        "originalTitle": "Le lycéen",
        "poster": "images/dialogando-con-la-vida.jpg",
        "director": "Christophe Honoré",
        "cast": [
            "Paul Kircher",
            "Juliette Binoche",
            "Vincent Lacoste",
            "Christophe Honoré",
            "Erwan Kepoa Falé"
        ],
        "year": 2022,
        "duration": 122,
        "country": "Francia",
        "genres": [
            "Drama"
        ],
        "synopsis": "Cuando su padre muere en un accidente, la vida del adolescente Lucas da un vuelco. Empezará a sufrir una profunda crisis existencial, al tiempo que su vida parece una bestia ingobernable, con sus pulsiones homosexuales y su itinerario en solitario, apenas acompañado por una madre y un hermano mayor. No será fácil conquistar la esperanza. Duración total de la sesión 150'.",
        "screenings": []
    },
    {
        "id": "cesar-1936",
        "title": "César",
        "originalTitle": "César",
        "poster": "images/cesar.jpg",
        "director": "Marcel Pagnol",
        "cast": [
            "Raimu",
            "Pierre Fresnay",
            "Charpin",
            "Orane Demazis",
            "Alida Rouffe"
        ],
        "year": 1936,
        "duration": 168,
        "country": "Francia",
        "genres": [
            "Drama"
        ],
        "synopsis": "Tras varios años de matrimonio con Fanny, muere Honoré Panisse. Fanny entonces acabará contando a su hijo Cesariot que su verdadero padre no era Panisse, sino Marius, que dejó Marsella veinte años atrás y marchó durante mucho tiempo al extranjero y que ahora vive en una ciudad cercana a Marsella.",
        "screenings": []
    },
    {
        "id": "no-quiero-volver-a-casa-2000",
        "title": "No quiero volver a casa",
        "originalTitle": "No quiero volver a casa",
        "poster": "images/no-quiero-volver-a-casa.jpg",
        "director": "Albertina Carri",
        "cast": [
            "Analía Couceyro",
            "Luciano Suardi",
            "Carlos Echeverría",
            "Gabino Suanes"
        ],
        "year": 2000,
        "duration": 74,
        "country": "Argentina",
        "genres": [
            "Drama"
        ],
        "synopsis": "La historia de dos familias muy distintas atravesada por un asesinato. Por un lado, la familia de Rubén, un joven de 25 años que no parece tener ningún objetivo en la vida. Por otro, la de Ricardo, un empresario venido a menos que tiene serios problemas con su socio. El vínculo que les une es una prostituta llamada Violeta. La sesión se completa con la proyección del cortometraje 'La hora del lobo' (Natalia Ferreyra, 2015), centrado en la ola de robos y saqueos durante la huelga policial de Córdoba en 2013 y la respuesta vecinal de los estudiantes. Duración total de la sesión 125'.",
        "screenings": []
    },
    {
        "id": "les-chansons-d-amour-2007",
        "title": "Les chansons d’amour",
        "originalTitle": "Les chansons d'amour",
        "poster": "images/les-chansons-d-amour.jpg",
        "director": "Christophe Honoré",
        "cast": [
            "Louis Garrel",
            "Cécile de France",
            "Ludivine Sagnier",
            "Clotilde Hesme",
            "Grégory Fitoussi"
        ],
        "year": 2007,
        "duration": 91,
        "country": "Francia",
        "genres": [
            "Drama",
            "Musical",
            "Romance"
        ],
        "synopsis": "Ismaël y Julie forman una pareja joven en París. Para reavivar una relación que se apaga, han incorporado a su cama a Alice, compañera de trabajo de él. Una muerte repentina rompe el trío y obliga a los que quedan, y a la familia de Julie, a aprender a vivir con la ausencia.",
        "screenings": []
    },
    {
        "id": "bosque-arriba-en-la-montana-2026",
        "title": "Bosque arriba en la montaña",
        "originalTitle": "Bosque arriba en la montaña",
        "poster": "images/bosque-arriba-en-la-montana.jpg",
        "director": "Sofía Bordenave",
        "cast": [],
        "year": 2026,
        "duration": 91,
        "country": "Argentina",
        "genres": [
            "Documental"
        ],
        "synopsis": "El 25 de noviembre de 2017, fuerzas de seguridad del Estado mataron al joven mapuche Rafael Nahuel en un bosque de la Patagonia argentina. En ese mismo bosque, Mirta Ñancunao ha luchado durante años contra empresas forestales. Un viaje por carretera recorre la historia de familias desintegradas por el genocidio conocido como la «Campaña del Desierto», que devastó comunidades y territorios a finales del siglo XIX. La película sigue a jóvenes que reconstruyen su identidad a través de la música, trazando un camino generacional entre la pérdida y la renovación. Un sendero, un testimonio y un viaje a través del desierto revelan que la lucha territorial mapuche es también una lucha por preservar su identidad, su cultura y su tierra. La sesión se completa con la proyección del cortometraje 'Hablan las aves' (Rodrigo Montani, 2026), un experimento etnográfico sobre la devastación de los bosques del Gran Chaco y las voces de los indígenas wichís. Duración total de la sesión 125'.",
        "screenings": []
    },
    {
        "id": "vivir-deprisa-amar-despacio-2018",
        "title": "Vivir deprisa, amar despacio",
        "originalTitle": "Plaire, aimer et courir vite",
        "poster": "images/vivir-deprisa-amar-despacio.jpg",
        "director": "Christophe Honoré",
        "cast": [
            "Pierre Deladonchamps",
            "Vincent Lacoste",
            "Denis Podalydès",
            "Adib Alkhalidey",
            "Quentin Thébault"
        ],
        "year": 2018,
        "duration": 132,
        "country": "Francia",
        "genres": [
            "Drama",
            "Romance"
        ],
        "synopsis": "Década de los 90. Arthur es un estudiante que vive en Rennes. Conocerá a Jacques, un escritor de París que vive con su hijo. Arthur y Rennes darán comienzo a una historia de amor durante el verano. Pero son los años en que el SIDA hacía estragos y Jacques sabe que tendrá vivir ese nuevo amor rápidamente.",
        "screenings": []
    },
    {
        "id": "la-dolorosa-1934",
        "title": "La dolorosa",
        "originalTitle": "La dolorosa",
        "poster": "images/la-dolorosa.jpg",
        "director": "Jean Grémillon",
        "cast": [
            "Rosita Díaz Gimeno",
            "Agustín Godoy",
            "Mary Amparo Bosch",
            "Pilar García",
            "Eva López",
            "María Anaya",
            "Maruja Berges",
            "Ramón Cebrián"
        ],
        "year": 1934,
        "duration": 85,
        "country": "España, Francia, Alemania",
        "genres": [
            "Drama",
            "Musical",
            "Vida rural",
            "Religión",
            "Zarzuela"
        ],
        "synopsis": "Rafael es un pintor que acude a un monasterio para restaurar un fresco de La dolorosa. La modelo de la pintura obsesiona a Rafael, que se enamora de ella. Pero Dolores mantiene relaciones con Natalio. Rafael decidirá entonces ingresar como novicio en el monasterio. Pero Dolores será engañada por Natalio.",
        "screenings": []
    },
    {
        "id": "marcello-mio-2024",
        "title": "Marcello mio",
        "originalTitle": "Marcello mio",
        "poster": "images/marcello-mio.jpg",
        "director": "Christophe Honoré",
        "cast": [
            "Chiara Mastroianni",
            "Catherine Deneuve",
            "Fabrice Luchini",
            "Nicole Garcia",
            "Melvil Poupaud",
            "Benjamin Biolay"
        ],
        "year": 2024,
        "duration": 120,
        "country": "Francia, Italia",
        "genres": [
            "Comedia",
            "Drama"
        ],
        "synopsis": "Durante un verano, Chiara Mastroianni, hija de las estrellas de cine Marcello Mastroianni y Catherine Deneuve, decide metamorfosearse en su padre, de manera que se viste como él, se peina y caracteriza como él, gesticula y habla como él... Lo imita con tal perfección que algunos empiezan a llamarle Marcello.",
        "screenings": []
    },
    {
        "id": "cortos-latinos-raices-aromas-y-color-2021-2025",
        "title": "Cortos latinos: Raíces, aromas y color",
        "originalTitle": "Cortos latinos: Raíces, aromas y color",
        "poster": "images/cortos-latinos-raices-aromas-y-color.jpg",
        "director": "Varios Autores",
        "cast": [],
        "year": 2025,
        "duration": 85,
        "yearText": "2021-2025",
        "country": "Varios",
        "genres": [
            "Cortometrajes",
            "Animación",
            "Ficción"
        ],
        "synopsis": "Cortos latinos: Raíces, aromas y color reúne una selección de cortometrajes latinoamericanos que invita a hacer un viaje lleno de color, ritmo y sabor, a través de historias entrañables para reflexionar y descubrir la fuerza de la amistad, la solidaridad, la magia del arte y el humor. El programa incluye:\n\n1. La vitualla (Santiago Posada, 2023): sobre la cocina y la memoria en la costa Caribe colombiana.\n\n2. El jardín mágico (Naira Carneiro, Carlon Hardt, 2025): una historia brasileña sobre generosidad.\n\n3. La Sixtina (Juan Camilo Fonnegra, 2022): centrada en una persona sin hogar que crea arte bajo un puente.\n\n4. Palabras mágicas (Carlon Hardt, 2023): una pieza sobre el poder del lenguaje.\n\n5. Xolo (Yuca, 2025): un viaje mágico en el Día de Muertos en México.\n\n6. El extraño caso del hombre bala (Roberto Valencia, 2023): sobre un misterioso forastero en un pueblo pequeño.\n\n7. Dos pajaritos. El huevo (Alejo Schettini, Alfredo Soderguit, 2021): una divertida competencia por un huevo.\n\n8. La gran hazaña (Luber Yesid Zúñiga Ordóñez, 2024): donde unos niños se unen para salvar a una gallina.\n\nDuración total de la sesión 85'.",
        "screenings": []
    },
    {
        "id": "eight-bridges-2026",
        "title": "Eight Bridges",
        "originalTitle": "Eight Bridges",
        "poster": "images/eight-bridges.jpg",
        "director": "James Benning",
        "cast": [],
        "year": 2026,
        "duration": 80,
        "country": "Estados Unidos",
        "genres": [
            "Documental",
            "Experimental"
        ],
        "synopsis": "El veterano James Benning filma ocho grandes puentes en Estados Unidos. Son planos estáticos de diez minutos cada uno. Duración total de la sesión 80'.",
        "screenings": []
    },
    {
        "id": "orange-flavor-wedding-2026",
        "title": "Orange Flavor Wedding",
        "originalTitle": "Mariage au goût d'orange",
        "poster": "images/orange-flavor-wedding.jpg",
        "director": "Christophe Honoré",
        "cast": [
            "Vincent Lacoste",
            "Paul Kircher",
            "Adèle Exarchopoulos",
            "Nadia Tereszkiewicz",
            "Alban Lenoir",
            "Noée Abita",
            "Malou Khebizi",
            "Park Ji-min",
            "Victoire Du Bois"
        ],
        "year": 2026,
        "duration": 115,
        "country": "Francia, Italia",
        "genres": [
            "Drama",
            "Romance"
        ],
        "synopsis": "Nantes, 1978. Jacques y Martine celebran su boda. Para la ocasión se han reunido muchas personas, familiares pero también algunas con las que todos desean estar. Hay camaradería, pero también tensiones que son fruto de heridas del pasado. ¿Se pueden curar las heridas de la infancia?",
        "screenings": []
    },
    {
        "id": "fanny-1932",
        "title": "Fanny",
        "originalTitle": "Fanny",
        "poster": "images/fanny.jpg",
        "director": "Marc Allégret",
        "cast": [
            "Raimu",
            "Pierre Fresnay",
            "Orane Demazis",
            "Charpin",
            "Alida Rouffe"
        ],
        "year": 1932,
        "duration": 140,
        "country": "Francia",
        "genres": [
            "Drama",
            "Romance"
        ],
        "synopsis": "Tras aceptar que su enamorado Marius emprenda un viaje por el mundo en busca de aventuras, Fanny se da cuenta de que está embarazada. Aunque sigue queriendo a Marius, el amor de su vida, con él ausente no le queda otra alternativa que empezar a plantearse secundar las proposiciones de matrimonio de su otro pretendiente, Honoré Panisse.",
        "screenings": []
    },
    {
        "id": "little-boy-2025",
        "title": "Little Boy",
        "originalTitle": "Little Boy",
        "poster": "images/little-boy.jpg",
        "director": "James Benning",
        "cast": [],
        "year": 2025,
        "duration": 75,
        "country": "Estados Unidos",
        "genres": [
            "Documental",
            "Experimental"
        ],
        "synopsis": "Como complemento a su película American Dreams: Lost and Found, el director James Benning ofrece una reflexión acerca de la historia de Estados Unidos, con una visión del pasado que mira al futuro, a través de la perspectiva de un niño pequeño. Duración total de la sesión 120'.",
        "screenings": []
    },
    {
        "id": "apenas-un-delincuente-1949",
        "title": "Apenas un delincuente",
        "originalTitle": "Apenas un delincuente",
        "poster": "images/apenas-un-delincuente.jpg",
        "director": "Hugo Fregonese",
        "cast": [
            "Jorge Salcedo",
            "Liliana Masi",
            "Tito Alonso",
            "Constancio Cerutti",
            "Mecha López"
        ],
        "year": 1949,
        "duration": 88,
        "country": "Argentina",
        "genres": [
            "Cine negro",
            "Drama"
        ],
        "synopsis": "La novia de José, abogada, le dice que, debido a un vacío legal, por estafar la máxima pena es seis años. Así que José –que arrastra deudas de juego– idea un plan: robar medio millón de pesos en la empresa donde trabaja, esconderlos y dejarse atrapar. En seis años será rico. Sin embargo, no contaba con la presión que sentirá encerrado en prisión. La sesión se completa con la proyección del cortometraje 'Engomado' (Toia Bonino, Marcos Joubert, 2021), un diario en vídeo grabado desde la cárcel mediante un teléfono de contrabando. Duración total de la sesión 105'.",
        "screenings": []
    },
    {
        "id": "la-deuda-2019",
        "title": "La deuda",
        "originalTitle": "La deuda",
        "poster": "images/la-deuda.jpg",
        "director": "Gustavo Fontán",
        "cast": [
            "Belén Blanco",
            "Edgardo Castro",
            "Mara Bestelli",
            "Marcelo Subiotto"
        ],
        "year": 2019,
        "duration": 74,
        "country": "Argentina",
        "genres": [
            "Drama"
        ],
        "synopsis": "No es la primera vez que Mónica no realiza un pago pendiente a uno de los clientes de su empresa. Ahora, su compañero Rafael vuelve a echar en falta dinero de las cuentas, en concreto la cantidad de quince mil pesos. El hecho es que Mónica ha usado el dinero para cuestiones personales y ahora tiene de plazo hasta la mañana siguiente para reponerlo. La sesión se completa con la proyección del cortometraje 'El brazo del whatsapp' (Martín Farina, 2019), sobre una reunión de amigos de la infancia cuya conversación se vuelve tensa al debatir sobre la continuidad en un grupo de chat. Duración total de la sesión 85'.",
        "screenings": []
    },
    {
        "id": "la-belle-mariniere-1932",
        "title": "La belle marinière",
        "originalTitle": "La belle marinière",
        "poster": "images/la-belle-mariniere.jpg",
        "director": "Harry Lachman",
        "cast": [
            "Madeleine Renaud",
            "Jean Gabin",
            "Pierre Blanchar",
            "Charles Camus"
        ],
        "year": 1932,
        "duration": 53,
        "country": "Francia",
        "genres": [
            "Drama",
            "Romance"
        ],
        "synopsis": "El capitán de la gabarra “La belle marinière” se casa con Marinette, una bella jovencita a la que ha salvado de morir ahogada. La vida de ambos transcurre plácidamente por las rutas del canal. Sin embargo, Marinette se enamorará de Sylvestre, un joven que trabaja con su marido, y la tensa situación se hará insostenible.",
        "screenings": []
    },
    {
        "id": "zulueta-aguirre-tentativa-y-obra",
        "title": "Zulueta / Aguirre. Tentativa y obra",
        "originalTitle": "Zulueta / Aguirre. Tentativa y obra",
        "poster": "images/zulueta-aguirre-tentativa-y-obra.jpg",
        "director": "Varios Autores",
        "cast": [],
        "year": null,
        "country": "España",
        "genres": [
            "Documental",
            "Experimental"
        ],
        "synopsis": "La sesión toma pie en el trabajo de identificación de materiales y obras de los fondos de Ivan Zulueta y Javier Aguirre en Filmoteca Española, abordando el dilema de dar o no estatus de obra inacabada a filmaciones con forma incompleta. A través del ensayo y la obra acabada, la muestra explora los métodos de trabajo menos sistemáticos de Zulueta y el anticine experimental de Javier Aguirre. Duración total de la sesión 71'.",
        "screenings": []
    },
    {
        "id": "carne-de-fieras-1936",
        "title": "Carne de fieras",
        "originalTitle": "Carne de fieras",
        "poster": "images/carne-de-fieras.jpg",
        "director": "Armand Guerra",
        "cast": [
            "Carme Guinovart",
            "Mauricio de Newark",
            "Antonia Baró",
            "Pedro Elías",
            "Enrique Guitart"
        ],
        "year": 1936,
        "duration": 71,
        "country": "España",
        "genres": [
            "Drama"
        ],
        "synopsis": "Pablo es un boxeador de buen corazón que está casado con una mujer, ex cantante de varietés, que le engaña con un compañero. Un día, al regresar a casa tras pasear por el El Retiro, sorprende en su esposa con su amante. Totalmente abatido se dejará golpear en un combate y acabará viendo un espectáculo circense, donde Marlène, una artista del circo baila desnuda en una jaula de leones. Pablo se enamorará de Marlène.",
        "screenings": []
    },
    {
        "id": "no-soy-yo-2024",
        "title": "No soy yo",
        "originalTitle": "C'est pas moi",
        "poster": "images/no-soy-yo.jpg",
        "director": "Leos Carax",
        "cast": [
            "Denis Lavant",
            "Katia Golubeva",
            "Nastassja Kinski",
            "Lola Dueñas",
            "Leos Carax"
        ],
        "year": 2024,
        "duration": 41,
        "country": "Francia",
        "genres": [
            "Documental",
            "Autobiografía"
        ],
        "synopsis": "Autorretrato del director Leos Carax, que responde sobre sí mismo con una panorámica de su filmografía y de su relación con el cine a lo largo de cuarenta años de carrera. Duración total de la sesión 90'.",
        "screenings": []
    },
    {
        "id": "pusher-un-paseo-por-el-abismo-1996",
        "title": "Pusher: Un paseo por el abismo",
        "originalTitle": "Pusher",
        "poster": "images/pusher.jpg",
        "director": "Nicolas Winding Refn",
        "cast": [
            "Kim Bodnia",
            "Mads Mikkelsen",
            "Zlatko Burić",
            "Laura Drasbæk",
            "Paprika Steen"
        ],
        "year": 1996,
        "duration": 110,
        "country": "Dinamarca",
        "genres": [
            "Cine negro",
            "Thriller",
            "Crimen"
        ],
        "synopsis": "Frank es un criminal que trafica con drogas en las calles de Copenhague. Cuando le surge una oportunidad con un cliente, se da cuenta de que, si logra una buena negociación, podrá dar el golpe de su vida. Sin embargo, en medio de la operación irrumpe la policía. Frank tiene ahora que saldar su deuda, pues se ha quedado sin droga y sin dinero. La empresa va a resultar complicada.",
        "screenings": []
    },
    {
        "id": "pusher-ii-con-las-manos-ensangrentadas-2004",
        "title": "Pusher II: Con las manos ensangrentadas",
        "originalTitle": "Pusher II",
        "poster": "images/pusher-ii.jpg",
        "director": "Nicolas Winding Refn",
        "cast": [
            "Mads Mikkelsen",
            "Leif Sylvester",
            "Anne Sørensen",
            "Slavko Labović",
            "Rammie Arif"
        ],
        "year": 2004,
        "duration": 100,
        "country": "Dinamarca",
        "genres": [
            "Cine negro",
            "Thriller",
            "Crimen"
        ],
        "synopsis": "Tonny sale de prisión y vuelve a estar en libertad. Esta vez, se ha propuesto hacer las cosas bien y no regresar a la cárcel; el primer paso es acudir a su padre. Aunque a éste no le hace ninguna gracia tener de vuelta a la oveja negra de la familia, decide darle una última oportunidad y le ofrece un puesto en su negocio. Tonny necesita el dinero y le atrae la idea de ser el padre del hijo de Charlotte, una prostituta. No obstante, el padre no llega a estar convencido del valor de su hijo; tanto es así, que llega a dar su visto bueno a un negocio de drogas bastante turbio...",
        "screenings": []
    },
    {
        "id": "libertarias-1996",
        "title": "Libertarias",
        "originalTitle": "Libertarias",
        "poster": "images/libertarias.jpg",
        "director": "Vicente Aranda",
        "cast": [
            "Ana Belén",
            "Victoria Abril",
            "Ariadna Gil",
            "Loles León",
            "Blanca Apilánez",
            "Laura Mañá"
        ],
        "year": 1996,
        "duration": 125,
        "country": "España, Italia, Bélgica",
        "genres": [
            "Drama",
            "Bélico",
            "Histórico"
        ],
        "synopsis": "Barcelona, julio de 1936. María, una joven monja que huye de su convento tras el estallido de la guerra, se refugia en un burdel y acaba unida a un grupo de milicianas anarquistas de Mujeres Libres, con las que marcha al frente de Aragón. Allí descubrirán que tienen que librar dos batallas: contra el enemigo y contra sus propios compañeros, que pretenden devolverlas a la retaguardia.",
        "screenings": [
            {
                "cinema": "Cine Doré",
                "date": "2026-12-27",
                "time": "17:30",
                "version": "Sesión acompañada del cortometraje:\n\nLa mujer y la guerra (Mauricio A. Sollin, 1938, DCP, B/N, 11'): reportaje sobre el papel jugado por la mujer durante la República y la Guerra Civil, no solo por aquellas que tuvieron cargos de responsabilidad, sino también por las que lucharon en el frente y desde la retaguardia, sustituyendo estas últimas en trabajos considerados hasta entonces masculinos a los desplazados al frente.\n\nDuración total de la sesión: 136'"
            }
        ]
    },
    {
        "id": "pusher-iii-soy-el-angel-de-la-muerte-2005",
        "title": "Pusher III: Soy el ángel de la muerte",
        "originalTitle": "Pusher III",
        "poster": "images/pusher-iii.jpg",
        "director": "Nicolas Winding Refn",
        "cast": [
            "Zlatko Burić",
            "Marin Jelača",
            "Sesse Lind",
            "Kamel Ben Safia",
            "Tom Lindhardt"
        ],
        "year": 2005,
        "duration": 108,
        "country": "Dinamarca",
        "genres": [
            "Cine negro",
            "Thriller",
            "Crimen"
        ],
        "synopsis": "Milo ya no es el que era, ha envejecido y ganado peso. Le acompañamos a lo largo de un solo día, y desde luego no es uno de sus mejores días. Se encuentra bajo una enorme presión, ya que debe organizar la fiesta del 25 cumpleaños de su exigente hija, además de hacerse cargo de toda la comida. Además, se ve envuelto en un negocio de drogas; esta vez, algo nuevo: éxtasis. Milo no conoce esta sustancia –prefiere la clásica heroína– y las cosas no salen como esperaba. Es estafado con las pastillas y debe hacer grandes esfuerzos para salir de esa situación tan precaria.",
        "screenings": []
    },
    {
        "id": "piscina-por-la-tarde-2026",
        "title": "Piscina por la tarde",
        "originalTitle": "Piscina por la tarde",
        "poster": "images/piscina-por-la-tarde.jpg",
        "director": "Pablo Llorca",
        "cast": [],
        "year": 2026,
        "duration": 82,
        "country": "España",
        "genres": [
            "Documental",
            "Ensayo"
        ],
        "synopsis": "Tras su reciente presentación en el festival Doclisboa, se estrena la última película de Pablo Llorca sobre urbanismo madrileño y los habitantes de los nuevos barrios. La obra sigue el regreso del narrador a España tras una ausencia de cinco años. A través de un recorrido pausado por los paisajes y las realidades urbanas del extrarradio de Madrid, la cinta construye un espacio de reflexión compartida sobre el aislamiento social y la transformación de una urbe marcada por el individualismo contemporáneo.",
        "screenings": []
    },
    {
        "id": "isla-indomita-2026",
        "title": "Isla indómita",
        "originalTitle": "Isla indómita",
        "poster": "images/isla-indomita.jpg",
        "director": "Pablo García Sanz",
        "cast": [],
        "year": 2026,
        "duration": 83,
        "country": "España",
        "genres": [
            "Documental"
        ],
        "synopsis": "En el corazón de la Montaña Palentina, nace Piedad Isla en 1926. Una mujer atípica en su época que, en los años 50 del siglo pasado, con tan solo una pequeña Kodak y una motocicleta comenzó a recorrer la comarca para retratar sus costumbres y modos de vida. Sin saberlo y sin referencia alguna, Piedad se convirtió en una figura clave de la fotografía neorrealista española. Esta es la historia de una mujer pionera y todo un referente en el territorio que la vio crecer.",
        "screenings": []
    },
    {
        "id": "el-hombre-mosca-1923",
        "title": "El hombre mosca",
        "originalTitle": "Safety Last!",
        "poster": "images/el-hombre-mosca.jpg",
        "director": "Fred C. Newmeyer, Sam Taylor",
        "cast": [
            "Harold Lloyd",
            "Mildred Davis",
            "Bill Strother",
            "Noah Young",
            "Westcott Besserer"
        ],
        "year": 1923,
        "duration": 77,
        "country": "Estados Unidos",
        "genres": [
            "Comedia",
            "Cine mudo"
        ],
        "synopsis": "Un joven provinciano se marcha a la gran ciudad para triunfar y poder casarse con su novia, a la que hace creer que es un importante directivo. Sin embargo, trabaja como dependiente en unos grandes almacenes. Para ganar un buen dinero extra, concibe un arriesgado plan publicitario que consiste en escalar la fachada del edificio.",
        "screenings": []
    },
    {
        "id": "la-playa-de-los-enchaquirados-2021",
        "title": "La playa de los enchaquirados",
        "originalTitle": "La playa de los enchaquirados",
        "poster": "images/la-playa-de-los-enchaquirados.jpg",
        "director": "Iván Mora Manzano",
        "cast": [],
        "year": 2021,
        "duration": 86,
        "country": "Ecuador",
        "genres": [
            "Documental"
        ],
        "synopsis": "Vicky es pescador de día y de noche es dueña de un bar. A través de ella conocemos una comunidad trans que forma parte de un pueblo de pescadores en la costa del Ecuador. ¿Con el tiempo aprendemos a aceptar al otro o, por el contrario, las diferencias nublan nuestra capacidad de mirar?",
        "screenings": []
    },
    {
        "id": "vidas-pasadas-2023",
        "title": "Vidas pasadas",
        "originalTitle": "Past Lives",
        "poster": "images/vidas-pasadas.jpg",
        "director": "Celine Song",
        "cast": [
            "Greta Lee",
            "Teo Yoo",
            "John Magaro"
        ],
        "year": 2023,
        "duration": 106,
        "country": "Estados Unidos",
        "genres": [
            "Drama",
            "Romance"
        ],
        "synopsis": "Nora y Hae Sung, dos amigos de la infancia con una conexión profunda, se separaron cuando la familia de Nora emigró de Corea del Sur. Veinte años más tarde, se reencuentran en Nueva York durante una semana mientras se enfrentan al amor, el destino y las elecciones que configuran una vida.",
        "screenings": []
    },
    {
        "id": "orgullo-y-prejuicio-2026",
        "title": "Orgullo y prejuicio",
        "originalTitle": "Orgullo y prejuicio",
        "poster": "images/orgullo-y-prejuicio.jpg",
        "director": "Matías Szulanski",
        "cast": [
            "Mailén Kritzer",
            "Alejandro Jovic",
            "Violeta Bussy",
            "Tomás Pernich",
            "Sol Masaedo"
        ],
        "year": 2026,
        "duration": 93,
        "country": "Argentina",
        "genres": [
            "Drama",
            "Comedia"
        ],
        "synopsis": "Versión contemporánea o libre dirigida por Matías Szulanski que adapta o reimagina los conflictos en torno al clásico de Jane Austen.",
        "screenings": []
    },
    {
        "id": "sucia-2026",
        "title": "Sucia",
        "originalTitle": "Sucia",
        "poster": "images/sucia.jpg",
        "director": "Bàrbara Mestanza, Marc Pujolar",
        "cast": [
            "Bàrbara Mestanza"
        ],
        "year": 2026,
        "duration": 82,
        "country": "España",
        "genres": [
            "Documental"
        ],
        "synopsis": "Tras sufrir una agresión sexual durante un masaje en una sala de masajes de Madrid, la actriz Bàrbara Mestanza transforma su trauma en una obra de teatro para confrontar la pregunta que todos le hacen: «¿Por qué no hiciste nada?».",
        "screenings": []
    },
    {
        "id": "la-perra-2026",
        "title": "La perra",
        "originalTitle": "La perra",
        "poster": "images/la-perra.jpg",
        "director": "Dominga Sotomayor",
        "cast": [
            "Manuela Oyarzún",
            "Selton Mello",
            "David Gaete",
            "Giannina Fruttero"
        ],
        "year": 2026,
        "duration": 112,
        "country": "Chile, Brasil",
        "genres": [
            "Drama"
        ],
        "synopsis": "En una remota isla del sur de Chile, Silvia, una solitaria mujer de mediana edad con un doloroso pasado, rescata a un cachorro abandonado y lo llama Yuri, el nombre que una vez eligió para la hija que nunca tuvo. A medida que su vínculo se profundiza, Silvia se vuelca en intentar enderezar un destino que durante mucho tiempo creyó irreparable.",
        "screenings": []
    },
    {
        "id": "fromzero-shorts-7-2026",
        "title": "Fromzero Shorts #7",
        "originalTitle": "Fromzero Shorts #7",
        "poster": "images/fromzero-shorts-7.jpg",
        "director": "Varios Autores",
        "cast": [],
        "year": 2026,
        "country": "España",
        "genres": [
            "Cortometrajes"
        ],
        "synopsis": "Nueva sesión de las Fromzero Sessions en la Sala Equis, que trae una selección de cortometrajes jóvenes, libres, atrevidos y premiados en festivales de todo el mundo. Nuevas voces y propuestas que sorprenden en la gran pantalla. Al finalizar la proyección, los asistentes pueden votar a sus cortometrajes favoritos mediante un código QR y participar en el sorteo de entradas gratuitas.",
        "screenings": []
    },
    {
        "id": "blood-feast-1963",
        "title": "Blood Feast",
        "originalTitle": "Blood Feast",
        "poster": "images/blood-feast.jpg",
        "director": "Herschell Gordon Lewis",
        "cast": [
            "Mal Arnold",
            "Connie Mason",
            "Highland Lassie",
            "Cody Mason",
            "Scott H. Hall"
        ],
        "year": 1963,
        "duration": 90,
        "country": "Estados Unidos",
        "genres": [
            "Terror",
            "Splatter",
            "Cine B"
        ],
        "synopsis": "Considerada la primera película de género 'splatter' de la historia del cine, sigue los pasos de Fuad Ramses, un estrafalario propietario de un servicio de catering en Miami que asesina ritualmente a varias mujeres jóvenes para utilizar sus partes corporales en la preparación de un banquete egipcio destinado a resucitar a la diosa Ishtar.",
        "screenings": []
    },
    {
        "id": "a-paixao-segundo-g-h-2023",
        "title": "A Paixão segundo G.H.",
        "originalTitle": "A Paixão segundo G.H.",
        "poster": "images/a-paixao-segundo-gh.jpg",
        "director": "Luiz Fernando Carvalho",
        "cast": [
            "Maria Fernanda Cândido",
            "Samira Nancassa"
        ],
        "year": 2023,
        "duration": 126,
        "country": "Brasil",
        "genres": [
            "Drama"
        ],
        "synopsis": "En 1964, tras el fin de una pasión y el despido de su criada, G.H., una escultora de Río de Janeiro, decide limpiar su apartamento. En el cuarto de servicio, G.H. se topa con una enorme cucaracha y experimenta su vía crucis existencial.",
        "screenings": []
    },
    {
        "id": "de-brisa-y-de-sol-2026",
        "title": "De brisa y de sol",
        "originalTitle": "De brisa y de sol",
        "poster": "images/de-brisa-y-de-sol.jpg",
        "director": "Chloé Lecci López",
        "cast": [
            "Carmen Pérez Núñez"
        ],
        "year": 2026,
        "duration": 62,
        "country": "Francia, España",
        "genres": [
            "Documental"
        ],
        "synopsis": "Carmen lleva casi ochenta años limpiando casas, emigrando desde su Murcia natal, pasando por París y ahora de vuelta a la Península, pero en Galicia. Cantar siempre fue su fuerza, su remedio contra el exilio. Hoy, en el pueblo gallego donde vive con su marido, su voz se mezcla con la de unas adolescentes, también venidas de otros lugares, y quienes en las melodías de su generación encuentran un espacio para soñar.",
        "screenings": []
    },
    {
        "id": "muchedumbre-2026",
        "title": "Muchedumbre",
        "originalTitle": "Muchedumbre",
        "poster": "images/muchedumbre.jpg",
        "director": "Felipe Rugeles Pineda",
        "cast": [],
        "year": 2026,
        "duration": 70,
        "country": "Colombia",
        "genres": [
            "Documental"
        ],
        "synopsis": "Un cineasta llega por accidente a un pueblo en ruinas cuyas almas silenciosas se niegan a revivir el pasado. Los restos de un rodaje realizado años atrás constituyen la única pista para comprender lo que una vez ocurrió allí.",
        "screenings": []
    },
    {
        "id": "cherri-2025",
        "title": "Cherri",
        "originalTitle": "Cherri",
        "poster": "images/cherri.jpg",
        "director": "Fabian Suarez",
        "cast": [
            "Juan Miguel Más",
            "Noslen Sánchez",
            "Roberto Díaz Gomar",
            "Gabriela Griffith",
            "Verónica Díaz",
            "Héctor Téllez Jr.",
            "Edith Massola"
        ],
        "year": 2025,
        "duration": 82,
        "country": "Cuba",
        "genres": [
            "Drama"
        ],
        "synopsis": "Cherri es gay, le encanta el ballet clásico y tiene un cuerpo que es una celebración extravagante del peso. Es coreógrafo de una compañía de ballet de talla grande en una clínica de pesas de La Habana mientras cuida a su esposo discapacitado. Aunque es consciente de que se están aprovechando de él, no puede evitar rendirse a su enamoramiento por Tim, un joven y atractivo guardia de seguridad que sacia su sed de amor.",
        "screenings": []
    },
    {
        "id": "siemprevivas-2026",
        "title": "Siemprevivas",
        "originalTitle": "Siemprevivas",
        "poster": "images/siemprevivas.jpg",
        "director": "Mar López Zapata",
        "cast": [],
        "year": 2026,
        "duration": 76,
        "country": "España",
        "genres": [
            "Documental"
        ],
        "synopsis": "Laura, una mujer trans de 65 años, dejó el cabaret y el trabajo de acompañante en el apogeo de su fama para cuidar de su madre. Veinte años después, quiere volver a trabajar, y sus amigas de Robadors Street la animan a superar sus miedos e inseguridades.",
        "screenings": []
    },
    {
        "id": "pero-abans-d-aixo-hi-haura-set-2026",
        "title": "Però abans d’això hi haurà set",
        "originalTitle": "Però abans d’això hi haurà set",
        "poster": "images/pero-abans-d-aixo-hi-haura-set.jpg",
        "director": "Màrius Intente y Pau Ballesté",
        "cast": [],
        "year": 2026,
        "duration": 55,
        "country": "España",
        "genres": [
            "Documental",
            "Cine experimental"
        ],
        "synopsis": "Como una bocanada de aire fresco del sotobosque, aparecen Remei de Ca la Fresca: Xantal, Artur, Víctor y Iago, cuatro jóvenes de Arbúcies que, con una música inclasificable, sacuden, plantan preguntas y abren grietas. Río arriba, mientras ellas cantan, las embotelladoras vacían el acuífero del Montseny, y AiguaClara, el colectivo vecinal de Arbúcies, les planta cara. “Però abans d’això hi haurà set” acompaña dentro y fuera de los escenarios, de forma cercana e íntima: ensayos, conciertos, gira, pero también compromiso y amor por el territorio.",
        "screenings": []
    },
    {
        "id": "oceano-titanico-2026",
        "title": "Océano Titánico",
        "originalTitle": "Titanic Ocean",
        "poster": "images/oceano-titanico.jpg",
        "director": "Konstantina Kotzamani",
        "cast": [
            "Arisa Sasaki",
            "Melina Mardini",
            "Haruna Matsui",
            "Masahiro Higashide",
            "Sei Matobu",
            "Kotone Hanase",
            "Hanna Muro",
            "Riku Nakamura",
            "Aki Kigoshi"
        ],
        "year": 2026,
        "duration": 130,
        "country": "Grecia, Alemania, Rumanía, España, Japón, Francia, Reino Unido, Chipre, Estados Unidos",
        "genres": [
            "Drama",
            "Fantástico",
            "Ciencia ficción"
        ],
        "synopsis": "En el centelleante universo de un internado especial que entrena a chicas adolescentes para convertirlas en sirenas profesionales, Akame, de 17 años, encontrará su voz de sirena, descubrirá el primer amor y experimentará una metamorfosis.",
        "screenings": []
    },
    {
        "id": "casi-todo-bien-2025",
        "title": "Casi todo bien",
        "originalTitle": "Casi todo bien",
        "poster": "images/casi-todo-bien.jpg",
        "director": "Andrés Salmoyraghi, Rafael López Saubidet",
        "cast": [
            "Marcel Borrás",
            "Silma López",
            "Lorenzo Ferro",
            "Julián Villagrán",
            "Secun de la Rosa",
            "Adelfa Calvo",
            "Iván Moraleda",
            "Viti Suárez",
            "Lou Cosette",
            "Rita Rodríguez Velasco",
            "Luis Dyangani"
        ],
        "year": 2025,
        "duration": 87,
        "country": "España",
        "genres": [
            "Comedia",
            "Drama"
        ],
        "synopsis": "Hilario es un escritor frustrado de 40 años que vive atrapado entre la nostalgia por la literatura clásica y el cinismo ante el mundo editorial contemporáneo. Mientras su novela es rechazada por todas las editoriales españolas, él se gana la vida en una librería e impartiendo un taller de escritura online. Sin embargo, cuando una noche de fiesta conoce a una chica que cree que puede ser la musa que siempre ha buscado, esto lo llevará a romper con la monotonía de su vida y arriesgarse a hacer cosas con las que nunca se había atrevido.",
        "screenings": []
    },
    {
        "id": "el-jorobado-de-notre-dame-1923",
        "title": "El jorobado de Notre Dame",
        "originalTitle": "The Hunchback of Notre Dame",
        "poster": "images/el-jorobado-de-notre-dame-1923.jpg",
        "director": "Wallace Worsley",
        "cast": [
            "Lon Chaney",
            "Patsy Ruth Miller",
            "Norman Kerry",
            "Cully Richards",
            "Excelsior Tower",
            "Virginia Pearson"
        ],
        "year": 1923,
        "duration": 110,
        "country": "Estados Unidos",
        "genres": [
            "Drama",
            "Cine mudo",
            "Romance",
            "Terror"
        ],
        "synopsis": "Adaptación clásica de la célebre novela de Victor Hugo. Ambientada en el París del siglo XV, narra la trágica historia de Quasimodo, el deforme campanero de la catedral de Notre Dame, y su devoción por la bondadosa gitana Esmeralda, mientras se ve envuelto en las intrigas y maquinaciones del malvado Jehan y el archidiácono Frollo.",
        "screenings": []
    },
    {
        "id": "la-caida-de-la-casa-usher-1928",
        "title": "La caída de la casa Usher",
        "originalTitle": "La Chute de la maison Usher",
        "poster": "images/la-caida-de-la-casa-usher-1928.jpg",
        "director": "Jean Epstein",
        "cast": [
            "Jean Debucourt",
            "Charles Lamy",
            "Margarita Gance",
            "Fournez-Goffard"
        ],
        "year": 1928,
        "duration": 63,
        "country": "Francia",
        "genres": [
            "Terror",
            "Cine mudo",
            "Drama",
            "Fantástico"
        ],
        "synopsis": "Adaptación maestra del célebre relato de Edgar Allan Poe dirigida por el vanguardista Jean Epstein. La historia sigue a un hombre que viaja a una sombría y apartada mansión para visitar a su amigo Roderick Usher, quien se encuentra obsesionado con pintar a su enfermiza esposa Madeleine, atrapada en una atmósfera de locura, decadencia y presagios fúnebres.",
        "screenings": []
    },
    {
        "id": "halloween-iii-1982",
        "title": "Halloween III: El temporada de la bruja",
        "originalTitle": "Halloween III: Season of the Witch",
        "poster": "images/halloween-iii-1982.jpg",
        "director": "Tommy Lee Wallace",
        "cast": [
            "Tom Atkins",
            "Stacey Nelkin",
            "Dan O'Herlihy",
            "Michael Currie",
            "Ralph Strait",
            "Essex Smith"
        ],
        "year": 1982,
        "duration": 98,
        "country": "Estados Unidos",
        "genres": [
            "Terror",
            "Ciencia ficción",
            "Misterio"
        ],
        "synopsis": "A diferencia de las demás entregas de la saga, esta secuela no sigue al asesino Michael Myers. Un médico de urgencias y la hija de una víctima investigan una misteriosa fábrica de máscaras de Halloween en un pequeño pueblo de California, descubriendo un siniestro complot tecnológico ideado por su propietario para sacrificar a los niños durante la noche de Halloween mediante unas máscaras conectadas a un fragmento de Stonehenge.",
        "screenings": []
    },
    {
        "id": "la-casa-del-horror-1927",
        "title": "La casa del horror",
        "originalTitle": "London After Midnight",
        "poster": "images/la-casa-del-horror-1927.jpg",
        "director": "Tod Browning",
        "cast": [
            "Lon Chaney",
            "Polly Moran",
            "Henry B. Walthall",
            "Marceline Day",
            "Conrad Nagel",
            "Edna Tichenor",
            "Claude King",
            "Andy MacLennan"
        ],
        "year": 1927,
        "duration": 72,
        "country": "Estados Unidos",
        "genres": [
            "Terror",
            "Cine mudo",
            "Vampiros",
            "Misterio"
        ],
        "synopsis": "La casa abandonada de un hombre asesinado es ocupada por un grupo de espectrales figuras. ¿Serán vampiros? El inspector Burke investiga a un sospechoso que, bajo hipnosis, puede estar cometiendo nuevos crímenes disfrazado de vampiro.",
        "screenings": [
        ]
    },
    {
        "id": "el-mago-rojo-1929",
        "title": "El mago rojo",
        "originalTitle": "The Last Performance",
        "poster": "images/el-mago-rojo-1929.jpg",
        "director": "Pál Fejös",
        "cast": [
            "Conrad Veidt",
            "Mary Philbin",
            "Leslie Fenton",
            "Fred MacKaye",
            "Gusztáv Pártos",
            "William H. Turner",
            "Anders Randolf",
            "Sam De Grasse",
            "George Irving"
        ],
        "year": 1929,
        "duration": 60,
        "country": "Estados Unidos",
        "genres": [
            "Drama",
            "Terror",
            "Romance",
            "Cine mudo"
        ],
        "synopsis": "Mago de fama internacional, Erik den Store se ha enamorado de su linda asistente Julie Fergeron, pero aunque ella demuestra un gran aprecio por él, su corazón se inclinará por Mark Royce, el joven ayudante que el mago emplea tras encontrarlo robando en su cuarto de hotel. Así comienza una historia de celos y tragedia.",
        "screenings": []
    },
    {
        "id": "el-estudiante-de-praga-1926",
        "title": "El estudiante de Praga",
        "originalTitle": "Der Student von Prag",
        "poster": "images/el-estudiante-de-praga-1926.jpg",
        "director": "Henrik Galeen",
        "cast": [
            "Conrad Veidt",
            "Eliza Landi",
            "Agnes Esterhazy",
            "Fritz Alberti",
            "Werner Schott",
            "Marianne Winkelstern"
        ],
        "year": 1926,
        "duration": 94,
        "country": "Alemania",
        "genres": [
            "Terror",
            "Fantástico",
            "Cine mudo",
            "Expresionismo alemán"
        ],
        "synopsis": "Obra cumbre del expresionismo alemán dirigida por Henrik Galeen y protagonizada por Conrad Veidt. Balduin, un estudiante pobre pero excelente esgrimista, hace un pacto fáustico con el misterioso y maquiavélico Scapinelli: a cambio de una gran fortuna, le cede su reflejo en el espejo. Sin embargo, su propio doble cobrará vida propia para atormentarlo y destruir su vida amorosa y social.",
        "screenings": []
    },
    {
        "id": "las-manos-de-orlac-1924",
        "title": "Las manos de Orlac",
        "originalTitle": "Orlacs Hände",
        "poster": "images/las-manos-de-orlac-1924.jpg",
        "director": "Robert Wiene",
        "cast": [
            "Conrad Veidt",
            "Alexandra Sorina",
            "Fritz Kortner",
            "Carmen Cartellieri",
            "Paul Askonas",
            "Hans Homma"
        ],
        "year": 1924,
        "duration": 93,
        "country": "Austria",
        "genres": [
            "Terror",
            "Cine mudo",
            "Expresionismo alemán",
            "Thriller"
        ],
        "synopsis": "Obra maestra indiscutible del expresionismo alemán dirigida por Robert Wiene. Paul Orlac, un virtuoso pianista, pierde sus manos en un terrible accidente de tren. Tras someterse a una operación quirúrgica experimental, le trasplantan las manos de un asesino ejecutado recientemente. Poco después, Orloc comienza a sentir que sus nuevas manos cobran voluntad propia y tienen impulsos homicidas.",
        "screenings": []
    },
    {
        "id": "el-legado-tenebroso-1927",
        "title": "El legado tenebroso",
        "originalTitle": "The Cat and the Canary",
        "poster": "images/el-legado-tenebroso-1927.jpg",
        "director": "Paul Leni",
        "cast": [
            "Laura La Plante",
            "Creighton Hale",
            "Forrest Stanley",
            "Tully Marshall",
            "Gertrude Astor",
            "Flora Finch",
            "Arthur Edmund Carewe",
            "Martha Mattox",
            "George Siegmann",
            "Lucien Littlefield"
        ],
        "year": 1927,
        "duration": 82,
        "country": "Estados Unidos",
        "genres": [
            "Terror",
            "Intriga",
            "Comedia de terror",
            "Cine mudo"
        ],
        "synopsis": "Los parientes del viejo rico Cyrus West están esperando su muerte para heredar. Pero el viejo Cyrus estipula que su voluntad deberá ser leída 20 años después de su muerte. Durante el día designado, sus expectantes herederos llegan a su mansión. La voluntad es leída y resulta que la única heredera es Annabelle West, siempre y cuando ella demuestre que está cuerda. Si no fuese así, el dinero y algunos diamantes irían a parar a otra persona, cuyo nombre está en un sobre sellado...",
        "screenings": []
    },
    {
        "id": "soy-mario-2026",
        "title": "Soy Mario",
        "originalTitle": "Soy Mario",
        "poster": "images/soy-mario-2026.jpg",
        "director": "Sharon Kleinberg",
        "cast": [
            "Oustin León",
            "Héctor Kotsifakis",
            "Mayra Batalla",
            "Mercedes Hernández",
            "Kristyan Ferrer"
        ],
        "year": 2026,
        "duration": 93,
        "country": "México",
        "genres": [
            "Drama"
        ],
        "synopsis": "Mario es un taxista trans que queda embarazado. Tiene la posibilidad de cumplir su deseo de ser padre, pero esto lo enfrenta a sus propias expectativas sobre su masculinidad. Antes de exponerse a una sociedad machista y llena de prejuicios, debe enfrentarse a sí mismo.",
        "screenings": []
    },
    {
        "id": "no-dejes-a-los-ninos-solos-2025",
        "title": "No dejes a los niños solos",
        "originalTitle": "No dejes a los niños solos",
        "poster": "images/no-dejes-a-los-ninos-solos-2025.jpg",
        "director": "Emilio Portes",
        "cast": [
            "Ana Serradilla",
            "Jesús Zavala",
            "José Sefami",
            "Paloma Woolrich",
            "Ricardo Galina",
            "Juan Pablo Velasco",
            "Armando Silva"
        ],
        "year": 2025,
        "duration": 97,
        "country": "México",
        "genres": [
            "Terror",
            "Thriller",
            "Sobrenatural"
        ],
        "synopsis": "Una madre se muda a una casa nueva con sus dos hijos. Una noche debe dejar a los hermanos solos en casa. Lo que comienza como una explosión de juego despreocupado pronto se convierte en una claustrofóbica historia de terror.",
        "screenings": []
    },
    {
        "id": "parvulos-hijos-del-apocalipsis-2024",
        "title": "Párvulos: Hijos del apocalipsis",
        "originalTitle": "Párvulos: Hijos del apocalipsis",
        "poster": "images/parvulos-hijos-del-apocalipsis-2024.jpg",
        "director": "Isaac Ezban",
        "cast": [
            "Farid Escalante Correa",
            "Leonardo Cervantes",
            "Mateo Ortega Casillas",
            "Carla Adell",
            "Noé Hernández",
            "Horacio F. Lazo",
            "Norma Flores",
            "Juan Carlos Remolina"
        ],
        "year": 2024,
        "duration": 118,
        "country": "México",
        "genres": [
            "Terror",
            "Thriller",
            "Zombis",
            "Distopía"
        ],
        "synopsis": "Tres jóvenes hermanos viven en una cabaña en medio del bosque y esconden un oscuro e inquietante secreto en el sótano, lidiando en un mundo postapocalíptico con una terrible amenaza.",
        "screenings": []
    },
    {
        "id": "estela-2024",
        "title": "Estela",
        "originalTitle": "Estela",
        "poster": "images/estela-2024.jpg",
        "director": "Adrián Araujo",
        "cast": [
            "Mara Lopez",
            "Cristian Gamero",
            "Mikael Lacko",
            "Meteora Fontana"
        ],
        "year": 2024,
        "duration": 90,
        "country": "México",
        "genres": [
            "Drama",
            "Terror",
            "Thriller"
        ],
        "synopsis": "Susana y Jorge deciden mudarse a una mansión frente a un lago, en busca de tranquilidad que les permita convertirse en padres. La obsesión de ella por quedar embarazada acaba por atraer al fantasma de una niña que busca una madre.",
        "screenings": []
    },
    {
        "id": "no-me-sigas-2025",
        "title": "No me sigas",
        "originalTitle": "No me sigas",
        "poster": "images/no-me-sigas-2025.jpg",
        "director": "Ximena García Lecuona, Eduardo Lecuona",
        "cast": [
            "Karla Coronado",
            "Yankel Stevan",
            "Julia Maqueo",
            "Cesar Serrano Prado \"Parker\"",
            "María Ulloa",
            "Miranda García",
            "Luz María Meza"
        ],
        "year": 2025,
        "duration": 89,
        "country": "México",
        "genres": [
            "Terror",
            "Sobrenatural",
            "Redes sociales"
        ],
        "synopsis": "Carla sueña con convertirse en una gran influencer, para conseguirlo decide fingir un embrujo en su apartamento. Sin embargo, al jugar con estas fuerzas oscuras, accidentalmente deja entrar a una entidad maligna real.",
        "screenings": []
    },
    {
        "id": "tormento-2025",
        "title": "Tormento",
        "originalTitle": "Tormento",
        "poster": "images/tormento-2025.jpg",
        "director": "Olallo Rubio",
        "cast": [
            "Natalia Solián",
            "Hoze Meléndez",
            "Fernando Banda"
        ],
        "year": 2025,
        "duration": 80,
        "country": "México",
        "genres": [
            "Terror",
            "Sobrenatural",
            "Thriller"
        ],
        "synopsis": "Una exhausta guardia de seguridad es transferida a una morgue y, en su primera noche, descubre que las sombras y los silencios esconden un tormento del que quizá no hay retorno.",
        "screenings": []
    },
    {
        "id": "tekenchu-el-ritual-de-los-nahuales-2026",
        "title": "Tekenchu, el ritual de los nahuales",
        "originalTitle": "Tekenchu, el ritual de los nahuales",
        "poster": "images/tekenchu-el-ritual-de-los-nahuales-2026.jpg",
        "director": "Carlos Matienzo Serment",
        "cast": [
            "Gerardo Oñate",
            "Alejandra Herrera",
            "Gerardo Trejoluna",
            "Caraly Sánchez"
        ],
        "year": 2026,
        "duration": 80,
        "country": "México",
        "genres": [
            "Terror",
            "Thriller",
            "Folk Horror"
        ],
        "synopsis": "Un hombre herido escapa de un ataque. En un pueblo, un policía investiga escalofriantes asesinatos de niños con los dientes extraídos. El caso revela un misterio de misticismo y leyendas sobre nahuales.",
        "screenings": []
    },
    {
        "id": "soy-frankelda-2025",
        "title": "Soy Frankelda",
        "originalTitle": "Soy Frankelda",
        "poster": "images/soy-frankelda-2025.jpg",
        "director": "Arturo Ambriz, Roy Ambriz",
        "cast": [],
        "year": 2025,
        "duration": 106,
        "country": "México",
        "genres": [
            "Animación",
            "Fantástico",
            "Musical",
            "Stop Motion",
            "Comedia de terror"
        ],
        "synopsis": "Frankelda, una decidida escritora mexicana del siglo XIX, viaja a su subconsciente para enfrentarse a los monstruos sobre los que ha escrito. Guiada por un príncipe atormentado, deberá restablecer el equilibrio entre ficción y realidad antes de que sea demasiado tarde.",
        "screenings": []
    },
    {
        "id": "hanna-y-las-navidades-olvidadas-2025",
        "title": "Hanna y las navidades olvidadas",
        "originalTitle": "Hanna i els Nadals oblidats",
        "poster": "images/hanna-y-las-navidades-olvidadas-2025.jpg",
        "director": "Elena Ruiz",
        "cast": [],
        "year": 2025,
        "duration": 88,
        "country": "España",
        "genres": [
            "Animación",
            "Infantil",
            "Aventuras",
            "Cine familiar",
            "Navidad"
        ],
        "synopsis": "Hanna y sus amigos monstruos vuelven para vivir su primera Navidad juntos. Cuando la malvada Gárgola se convierte en el Espíritu de Navidad, todos los humanos y criaturas olvidan estas fiestas. Para salvarla, Hanna empieza una misión épica guiada por la misteriosa Esna, viajando por mundos repletos de magia y peligros. El tiempo se agota y, si fracasan, la Navidad desaparecerá para siempre. Mientras, Gárgola y su fiel Cíclope quieren usurpar el trono y gobernar la magia navideña.",
        "screenings": [
            {
                "cinema": "Casa de México",
                "date": "2026-12-20",
                "time": "12:00"
            }
        ]
    },
    {
        "id": "happy-together-1997",
        "title": "Happy Together",
        "originalTitle": "Chun gwong cha sit",
        "poster": "images/happy-together-1997.jpg",
        "director": "Wong Kar-Wai",
        "cast": [
            "Leslie Cheung",
            "Tony Leung Chiu-Wai",
            "Chang Chen"
        ],
        "year": 1997,
        "duration": 96,
        "country": "Hong Kong",
        "genres": [
            "Drama",
            "Romance",
            "Drama romántico",
            "Cine LGTBI"
        ],
        "synopsis": "Lai Yiu-Kai y Ho Po-Wing viven una apasionada relación. Viajan desde Hong Kong a Argentina, pero la llegada al nuevo país parece transformar las cosas y Ho, de repente, abandona a Lai. Éste comienza a trabajar como portero de un bar, con el único afán de reunir el dinero suficiente para volver a su país. Un día Ho reaparece, pero las cosas ya no son iguales…",
        "screenings": []
    },
    {
        "id": "perfect-blue-1997",
        "title": "Perfect Blue",
        "originalTitle": "Pākefu Burū",
        "poster": "images/perfect-blue-1997.jpg",
        "director": "Satoshi Kon",
        "cast": [
            "Junko Iwao",
            "Rica Matsumoto",
            "Shinpachi Tsuji",
            "Masaaki Ôkura",
            "Yôsuke Akimoto"
        ],
        "year": 1997,
        "duration": 81,
        "country": "Japón",
        "genres": [
            "Animación",
            "Thriller",
            "Cine negro",
            "Intriga",
            "Animación para adultos"
        ],
        "synopsis": "Mima es la cantante de un famoso grupo musical japonés. Debido al fracaso de ventas de sus discos, su mánager decide apartarla del grupo y darle un papel en una serie de televisión. Mima cae entonces en una profunda depresión que la lleva a replantearse su vida y su carrera, pero su crisis se agrava cuando descubre que su vida está al alcance de cualquiera en Internet y que alguien la está vigilando. Cuando la serie empieza a emitirse por televisión, Mima comprueba que la ficción se reproduce en su vida real: sueño y realidad se confunden hasta el punto de cuestionarse su propia identidad. El desarrollo de los acontecimientos y su propia intuición llevarán a la protagonista a un desenlace absolutamente inesperado…",
        "screenings": []
    },
    {
        "id": "el-espejo-2020",
        "title": "El espejo",
        "originalTitle": "El espejo",
        "poster": "images/el-espejo-2020.jpg",
        "director": "Marco Berger",
        "cast": [
            "Ivan Corujo",
            "Marco Berger"
        ],
        "year": 2020,
        "duration": 102,
        "country": "Argentina",
        "genres": [
            "Drama",
            "Romance"
        ],
        "synopsis": "Juan, un joven director de cine, invita a Mateo, un antiguo actor que dejó atrás sus aspiraciones artísticas para formar una familia y dedicarse a una vida laboral estable, a protagonizar su próximo cortometraje. Lo que comienza como una colaboración profesional se convierte poco a poco en un espacio ambiguo donde la creación y el deseo se confunden.",
        "screenings": []
    },
    {
        "id": "bahia-de-sangre-1971",
        "title": "Bahía de sangre",
        "originalTitle": "Reazione a catena",
        "poster": "images/bahia-de-sangre-1971.jpg",
        "director": "Mario Bava",
        "cast": [
            "Claudine Auger",
            "Luigi Pistilli",
            "Claudio Camaso",
            "Anna Maria Rosati",
            "Chris Avram",
            "Leopoldo Trieste",
            "Laura Betti",
            "Brigitte Skay",
            "Isa Miranda",
            "Paola Montenero",
            "Guido Boccaccini"
        ],
        "year": 1971,
        "duration": 84,
        "country": "Italia",
        "genres": [
            "Terror",
            "Intriga",
            "Giallo",
            "Slasher"
        ],
        "synopsis": "Una bahía, objeto del deseo de diversos personajes ambiciosos, será el espacio fatal donde se producirá una cadena de muertes causadas por sádicos asesinatos. Al parecer, una trama de oscuros intereses es el motor que impulsa una rueda criminal implacable.",
        "screenings": []
    },
    {
        "id": "i-rarely-wake-up-dreaming-2024",
        "title": "I Rarely Wake Up Dreaming",
        "originalTitle": "I Rarely Wake Up Dreaming",
        "poster": "images/i-rarely-wake-up-dreaming.jpg",
        "director": "Isabelle Stever",
        "cast": [
            "Irina Mak",
            "Markus Bright",
            "Tania Myronyshena",
            "Viktor Zhdanov"
        ],
        "year": 2024,
        "duration": 100,
        "country": "Alemania",
        "genres": [
            "Comedia",
            "Drama"
        ],
        "synopsis": "El amor de Olya y Oleh, una joven pareja queer ucraniana, se pone a prueba cuando la transición de género de uno de ellos coincide con la invasión a gran escala de Rusia. A medida que la guerra reduce y pone a prueba los límites de la masculinidad y la feminidad, ambos luchan por mantener su vínculo y su identidad.",
        "screenings": []
    },
    {
        "id": "jaleos-2026",
        "title": "Jaleos",
        "originalTitle": "Jaleos",
        "poster": "images/jaleos-2026.jpg",
        "director": "Isaki Lacuesta",
        "cast": [
            "Rocío Molina",
            "Alba Flores",
            "C. Tangana",
            "Soleá Morente",
            "Georges Didi-Huberman",
            "Pedro G. Romero",
            "Perrate de Utrera",
            "Serranito",
            "José Manuel Gamboa",
            "Nazario",
            "Pastora Filigrana"
        ],
        "year": 2026,
        "duration": 78,
        "country": "España",
        "genres": [
            "Documental",
            "Documental sobre música",
            "Flamenco"
        ],
        "synopsis": "Largometraje documental construido con archivo, testimonios sonoros y grabaciones actuales que explora cómo la historia del flamenco está íntimamente ligada a la modernidad y al nacimiento de las máquinas. Entre el cuento y el ensayo, propone un viaje por episodios sorprendentes y poco conocidos: del primer film de Edison con la bailaora Carmencita a la fascinación flamenca del nazismo y las vanguardias artísticas. Un recorrido por los siglos XX y XXI, atravesando el mundo y conectando flamenco, política, arte e historia, guiado por un coro de voces diversas, con artistas contemporáneos y figuras clave del flamenco.",
        "screenings": []
    },
    {
        "id": "gugus-world-2026",
        "title": "Gugu’s world",
        "originalTitle": "Feito Pipa",
        "poster": "images/gugus-world-2026.jpg",
        "director": "Allan Deberton",
        "cast": [
            "Lázaro Ramos",
            "Teca Pereira",
            "Yuri Gomes",
            "Carlos Francisco",
            "Georgina Castro",
            "Alda Pessoa",
            "David Santos"
        ],
        "year": 2026,
        "duration": 93,
        "country": "Brasil",
        "genres": [
            "Drama",
            "Infancia",
            "Fútbol",
            "Familia"
        ],
        "synopsis": "Gugu es un chico afeminado que sueña con convertirse en un gran jugador de fútbol. Criado por su abuela con Alzheimer, hará lo que sea por ocultar su enfermedad para no tener que vivir con su padre, que no le acepta en absoluto.",
        "screenings": []
    },
    {
        "id": "numakage-public-pool-2025",
        "title": "Numakage Public Pool",
        "originalTitle": "Numakage Public Pool",
        "poster": "images/numakage-public-pool-2025.jpg",
        "director": "Shingo Ōta",
        "cast": [],
        "year": 2025,
        "duration": 80,
        "country": "Japón",
        "genres": [
            "Documental"
        ],
        "synopsis": "Durante más de cincuenta años, Numakage, una piscina pública suburbana de Tokio, ha sido un punto de encuentro entre personas mayores, familias y comunidades de cruising gay. Ante su demolición, a pesar de la oposición local, la película recorre el duelo colectivo a través de las cinco etapas de Kübler-Ross, cuestionando una pérdida normalmente reservada a la muerte humana.",
        "screenings": []
    },
    {
        "id": "goya-el-ojo-que-escucha-2022",
        "title": "Goya. El ojo que escucha",
        "originalTitle": "Goya. El ojo que escucha",
        "poster": "images/goya-el-ojo-que-escucha-2022.jpg",
        "director": "José Luis López-Linares",
        "cast": [
            "Carlos Saura",
            "Jean-Claude Carrière",
            "Julian Schnabel",
            "Nahal Tajadod",
            "Luis Antonio González Marín",
            "Charlotte Chastel-Rousseau",
            "Guillermo Pérez Villalta",
            "Pascual Adolfo Lopez Salueña"
        ],
        "year": 2022,
        "duration": 87,
        "country": "España",
        "genres": [
            "Documental",
            "Documental sobre arte"
        ],
        "synopsis": "Documental sobre la figura y la obra de Francisco de Goya, explorando su mirada, su proceso creativo y la profunda vigencia de su arte a través del análisis de expertos, artistas y creadores contemporáneos.",
        "screenings": []
    },
    {
        "id": "sesion-de-cortometrajes-terror-2026",
        "title": "Sesión de Cortometrajes - Terror 2026",
        "originalTitle": "Sesión de Cortometrajes - Terror 2026",
        "poster": "images/sesion-cortos-terror-2026.jpg",
        "director": "Varios directores",
        "cast": [],
        "year": "2023-2026",
        "duration": 75,
        "country": "España",
        "genres": [
            "Terror",
            "Cortometrajes",
            "Antología"
        ],
        "synopsis": "Sesión especial de cortometrajes de terror (reuniendo obras producidas entre 2023 y 2026) compuesta por cinco piezas:\n\n1. Ahora vuelvo (2023, 13 min.): Dirigido por Lucas Paulino y Gabe Ibáñez. María, una niña de 7 años, se queda sola en casa mientras su madre sale a hacer la compra. Al prolongarse la noche y alguien llamar a la puerta, la pequeña empieza a dudar si quien está al otro lado es realmente su madre o una presencia oscura.\n\n2. Tenéis que verlo (2026, 16 min.): Dirigido por Nacho Solana. Una pareja de treintañeros visita a unos amigos que acaban de tener un bebé. Lo que iba a ser una breve visita de cortesía se convierte en una experiencia perturbadora que revela que ni los padres están tan bien como dicen, ni el recién nacido es tan normal como aparenta.\n\n3. Tinieblas (2025, 15 min.): Dirigido por Raúl Cerezo y Carlos Moriana. Miriam acude a la casa de sus abuelos para recoger ropa tras la repentina hospitalización de su abuela, quien sufre demencia. Al entrar en la vivienda, la atmósfera opresiva y los oscuros recuerdos del desván atenazan a la joven en una espiral de terror psicológico.\n\n4. The Call (2025, 9 min.): Dirigido por Kiko Prada. Sophia trabaja en una compañía de seguros revisando facturas pendientes y, durante su jornada laboral rutinaria, le toca realizar una llamada a Jonathan David Brown que desencadenará una tensa situación de suspense.\n\n5. Mi zona (2023, 19 min.): Dirigido por Cristian Beteta. Paula conduce de madrugada tras una larga fiesta cuando su coche sufre una avería en medio de un solitario paraje desértico. Decidida a esperar asistencia, se verá envuelta en una situación límite donde el azar y la amenaza constante juegan con su supervivencia.",
        "screenings": []
    },
    {
        "id": "memotest-2026",
        "title": "Memotest",
        "originalTitle": "Memotest",
        "poster": "images/memotest-2026.jpg",
        "director": "Catalina Cortinez",
        "cast": [
            "Violeta Postolski",
            "Carola Arbós",
            "Guillermina Broens",
            "Federico Edelstein"
        ],
        "year": "2026",
        "duration": 86,
        "country": "Argentina",
        "genres": [
            "Comedia"
        ],
        "synopsis": "María, una joven estudiante de comedia musical, está convencida de estar perdiendo la memoria. A medida que se adentra en los ensayos de una obra su preocupación se incrementa, junto con una atracción inesperada por Mariángeles, la actriz principal. Una divertida comedia de humor realizada con sus propios medios por un entusiasta grupo de jóvenes.",
        "screenings": []
    },
    {
        "id": "test-2026",
        "title": "Test",
        "originalTitle": "Test",
        "poster": "images/test-2026.jpg",
        "director": "Sam McConnell",
        "cast": [
            "Brock Yurich",
            "Matthew Morrison",
            "Tammy Blanchard",
            "Mike Edward",
            "Paloma Garcia-Lee"
        ],
        "year": "2026",
        "duration": 113,
        "country": "Estados Unidos",
        "genres": [
            "Drama"
        ],
        "synopsis": "Un joven culturista de la américa profunda tendrá que lidiar con una madre alcohólica, un padre ausente y una inexplicable fe para poder enfrentarse a un deseo que llevaba reprimiendo desde hace mucho tiempo.",
        "screenings": []
    },
    {
        "id": "cortos-internacionales-iii-2025-2026",
        "title": "Cortos Internacionales III",
        "originalTitle": "Cortos Internacionales III",
        "poster": "images/cortos-internacionales-iii.jpg",
        "director": "Varios directores",
        "cast": [],
        "year": "2025-2026",
        "duration": 81,
        "country": "Brasil, India, Estados Unidos, China, Francia",
        "genres": [
            "Cortometrajes",
            "Antología",
            "Drama"
        ],
        "synopsis": "Sesión especial de cortometrajes internacionales (reuniendo obras producidas entre 2025 y 2026) compuesta por cinco piezas:\n\n1. La premiére marche (2025): Victoire, una judoka de 20 años, ve cómo su identidad trans queda al descubierto en pleno torneo. Sonia, su próxima oponente, se niega a enfrentarse a ella, transformando el gimnasio en un campo de batalla de debates sobre equidad y seguridad.\n\n2. Delay (2025): Un padre gay chino intenta asistir a la boda de su hijo heterosexual en París, un viaje con un retraso imprevisible que explora los lazos familiares tras un largo proceso de aceptación y divorcio.\n\n3. Today and Tmrw (2026): Dos mejores amigas, Mariah y Kimberly, navegan por su rutina extraescolar en Nueva York mientras un día corriente da un giro inesperado al salir a la luz sentimientos no expresados entre ellas.\n\n4. UPAASMAAR (Upon Starvation) (2026): Vivek, un carterista en Pune, utiliza la seducción en autobuses abarrotados para robar y satisfacer sus propios deseos, hasta que el encuentro con Kartik, un estudiante que busca una intimidad genuina, desestabiliza su control.\n\n5. Sandra Roque (2026): En una parada de autobús, una mujer sufre un violento estallido tras ser llamada burlonamente 'Jimmy Cliff', desvelando la caótica cadena de hechos y la intensa relación con su pareja, Samira, en torno a una motocicleta.",
        "screenings": []
    },
    {
        "id": "cortos-nacionales-ii-2025-2026",
        "title": "Cortos Nacionales II",
        "originalTitle": "Cortos Nacionales II",
        "poster": "images/cortos-nacionales-ii.jpg",
        "director": "Varios directores",
        "cast": [],
        "year": "2025-2026",
        "duration": 74,
        "country": "España",
        "genres": [
            "Cortometrajes",
            "Antología",
            "Drama"
        ],
        "synopsis": "Sesión especial de cortometrajes nacionales (reuniendo obras producidas entre 2025 y 2026) compuesta por cinco piezas:\n\n1. Los pájaros (2026, 10 min.): Álvaro, un joven nadador de 17 años, vive atrapado entre la exigencia paterna y la violencia familiar, encontrando un frágil refugio en su compañero Jose mientras intenta proteger a los suyos.\n\n2. Blue berri (2025, 17 min.): Celia acoge en su casa a Judit tras haberse separado en mitad de un embarazo, llenando la nevera de arándanos mientras su relación especial evoluciona entre dudas sobre la dirección de su amor.\n\n3. L’horitzó (2026, 20 min.): Dos jóvenes regresan a Barcelona compartiendo una furgoneta, convirtiendo el trayecto en un espacio de reflexión sobre qué modelo de relaciones románticas desean construir.\n\n4. Piedra, papel y tijera (2025, 18 min.): Un aclamado escritor reúne a sus cuatro mejores amigos en una casa de campo para proponerles un juego inquietante: relatar el mejor recuerdo con él para que elija al vencedor del fin de semana.\n\n5. Sra. Antònia (2026, 9 min.): La descolorida y solitaria vida de la Sra. Antònia da un vuelco cuando una pareja de lesbianas se muda enfrente, despertando en ella recuerdos enterrados de su juventud.",
        "screenings": []
    },
    {
        "id": "el-amor-era-esto-universo-juanma-carrillo-2026",
        "title": "El amor era esto: Universo Juanma Carrillo",
        "originalTitle": "El amor era esto: Universo Juanma Carrillo",
        "poster": "images/el-amor-era-esto-juanma-carrillo.jpg",
        "director": "Juanma Carrillo",
        "cast": [],
        "year": "2026",
        "duration": 60,
        "country": "España",
        "genres": [
            "Cortometrajes",
            "Antología"
        ],
        "synopsis": "Sesión especial dedicada al universo cinematográfico del director Juanma Carrillo bajo el título 'El amor era esto', compuesta por una selección de seis cortometrajes que exploran las relaciones, los deseos y las complejidades afectivas a través de los títulos: Born Heroes, Consecuente, Caníbales, Andamio, Fuckbuddies y Muero de amor.",
        "screenings": []
    },
    {
        "id": "cortos-nacionales-iii-2026",
        "title": "Cortos Nacionales III",
        "originalTitle": "Cortos Nacionales III",
        "poster": "images/cortos-nacionales-iii.jpg",
        "director": "Varios directores",
        "cast": [],
        "year": 2026,
        "duration": 75,
        "country": "España",
        "genres": [
            "Cortometrajes",
            "Antología",
            "Drama"
        ],
        "synopsis": "Sesión especial de cortometrajes nacionales compuesta por cinco piezas:\n\n1. Demasiado pronto: Clara, una treintañera adicta al trabajo, conoce a Eva, una joven guitarrista a la que acaban de dejar, desencadenando un encuentro que remueve los recuerdos y formas opuestas de vivir el pasado de ambas.\n\n2. El bañador: En el verano de 2003, dos amigos de catorce años, Miguel y Javi, pasan sus días en la piscina entre videojuegos y una apuesta sobre quién aguanta más bajo el agua, transformando su amistad ante los primeros deseos.\n\n3. Entailles de feu: Tras el robo de su corazón a manos de su propia sombra, el ser humano debe volver a aprender a disfrutar de las cosas simples de la vida.\n\n4. Cuerpos celestes: Enzo, un joven solitario decidido a acabar con su vida, es abducido por una fuerza del cielo hacia una nave espacial mientras grababa su carta de suicidio, encontrando a una criatura estelar con quien conecta profundamente.\n\n5. Crudas: Tras una noche de borrachera, Roberta, Valeria y Sandra se despiertan con resaca, un estado de malestar que les lleva a revelar sus facetas más tiernas y dolorosas, fortaleciendo su amistad.",
        "screenings": []
    },
    {
        "id": "elles-2026",
        "title": "Elles",
        "originalTitle": "Elles",
        "poster": "images/elles-2026.jpg",
        "director": "Natalia González",
        "cast": [
            "陳臻 Julie Zhen",
            "Lola Luna Carabante",
            "Aroa Rojas",
            "Helena Marant",
            "Luar Labarta",
            "Leo Mulió",
            "Jose Belmonte",
            "Sergio Domínguez"
        ],
        "year": "2026",
        "duration": 72,
        "country": "España",
        "genres": [
            "Drama"
        ],
        "synopsis": "Lola empieza su transición de género sin una red que la entienda. Una travesti le ayudará a buscar su sitio en una mágica comunidad trans y no binarie donde ciertas hormonas producen metamorfosis animales. Esta ópera prima es una película autofinanciada y producida por un equipo íntegramente compuesto por personas LGTBIQ+.",
        "screenings": []
    },
    {
        "id": "nieta-de-mi-abuela-2025",
        "title": "Nieta de mi abuela",
        "originalTitle": "Nieta de mi abuela",
        "poster": "images/nieta-de-mi-abuela-2025.jpg",
        "director": "Tatiana Fernández",
        "cast": [
            "Tatiana Fernández Geara",
            "Lia Briones",
            "César A. Fernández Pichardo",
            "Teresina Fernández Pichardo",
            "Mirna Forabosco",
            "Angela Geara",
            "Soeren Henn",
            "Enzo Pessa",
            "Teresa Pichardo Hinojosa"
        ],
        "year": 2025,
        "duration": 71,
        "country": "República Dominicana",
        "genres": [
            "Documental"
        ],
        "synopsis": "«No termines solo como lo hice yo». Esta súplica que hizo su abuela antes de fallecer obsesiona a Tatiana, una cineasta de documentales soltera de 40 años. Llena de preguntas sobre lo que significa «no terminar sola», Tatiana explora la vida de su abuela Teresa: una mujer imponente que era dueña de una icónica sala de cine, se divorció tres veces y desafió las normas sociales dominicanas de su época. La cineasta emprende un viaje a través de archivos familiares, películas antiguas y cientos de cartas, construyendo —o intentando deconstruir— una historia sobre el amor, las expectativas y la soledad.",
        "screenings": []
    },
    {
        "id": "quien-puede-matar-a-un-nino-1976",
        "title": "¿Quién puede matar a un niño?",
        "originalTitle": "¿Quién puede matar a un niño?",
        "poster": "images/quien-puede-matar-a-un-nino-1976.jpg",
        "director": "Narciso Ibáñez Serrador",
        "cast": [
            "Lewis Fiander",
            "Prunella Ransome",
            "Andrés Vázquez",
            "María Luisa Arias"
        ],
        "year": 1976,
        "duration": 100,
        "country": "España",
        "genres": [
            "Terror",
            "Thriller",
            "Cine de culto"
        ],
        "synopsis": "Tom y Evelyn son una pareja de turistas ingleses que viaja a una población costera española para disfrutar de su luna de miel. Sin embargo, cuando llegan, se quedan decepcionados: el lugar es demasiado bullicioso para pasar unas tranquilas vacaciones. Deciden entonces alquilar una barca para visitar una pequeña isla en la que Tom había estado cuando era más joven. Su sorpresa será mayúscula cuando descubran que los únicos habitantes de la isla son niños.",
        "screenings": []
    },
    {
        "id": "el-hombre-elefante-1980",
        "title": "El hombre elefante",
        "originalTitle": "The Elephant Man",
        "poster": "images/el-hombre-elefante-1980.jpg",
        "director": "David Lynch",
        "cast": [
            "Anne Bancroft",
            "Anthony Hopkins",
            "Dexter Fletcher",
            "Freddie Jones",
            "John Gielgud",
            "John Hurt",
            "Wendy Hiller"
        ],
        "year": 1980,
        "duration": 125,
        "country": "Estados Unidos",
        "genres": [
            "Drama",
            "Basado en hechos reales",
            "Cine negro"
        ],
        "synopsis": "A finales del siglo XIX, el doctor Frederick Treves descubre en un circo a un hombre llamado John Merrick. Se trata de un ciudadano británico con la cabeza monstruosamente deformada, que vive en una situación de constante humillación y sufrimiento al ser exhibido diariamente como una atracción de feria.",
        "screenings": []
    },
    {
        "id": "burlesque-2010",
        "title": "Burlesque",
        "originalTitle": "Burlesque",
        "poster": "images/burlesque-2010.jpg",
        "director": "Steve Antin",
        "cast": [
            "Cher",
            "Christina Aguilera",
            "Kristen Bell",
            "Stanley Tucci"
        ],
        "year": 2010,
        "duration": 119,
        "country": "Estados Unidos",
        "genres": [
            "Drama",
            "Música",
            "Musical"
        ],
        "synopsis": "Ali Rose (Aguilera) es una chica de pueblo que se traslada a la gran ciudad y entra a trabajar como camarera en un club de variedades; pero, muy pronto, su objetivo será demostrarle a la encargada del local, Tess (Cher), que tiene talento para ser una de las chicas del espectáculo encima del escenario.",
        "screenings": []
    },
    {
        "id": "vino-la-noche-2025",
        "title": "Vino la noche",
        "originalTitle": "Vino la noche",
        "poster": "images/vino-la-noche-2025.jpg",
        "director": "Paolo Tizón",
        "cast": [
            "Britman Machari",
            "Hulber Ahuanari",
            "Jhordy Febre",
            "Larry Morales",
            "Luis Huaman",
            "Terry Ramos",
            "Wanderley Yauri"
        ],
        "year": 2025,
        "duration": 93,
        "country": "Perú",
        "genres": [
            "Documental"
        ],
        "synopsis": "La creación de un comando peruano. Un grupo de jóvenes se enlista en un riguroso entrenamiento militar en la Fuerza Aérea del Perú que busca transformarlos en operadores especiales. Sueñan con convertirse en ‘hombres de guerra’ y ansían su primera misión real en el VRAEM. Sin embargo, el enemigo es invisible. En medio del hermético mundo militar peruano, estos jóvenes transitan del entusiasmo juvenil a la disciplina extrema. En medio de la dureza del entrenamiento, emergen también la camaradería y la compasión.",
        "screenings": []
    },
    {
        "id": "reinas-2024",
        "title": "Reinas",
        "originalTitle": "Reinas",
        "poster": "images/reinas-2024.jpg",
        "director": "Klaudia Reynicke, Diego Vega",
        "cast": [
            "Abril Gjurinovic",
            "Luana Vega",
            "Jimena Lindo",
            "Gonzalo Molina",
            "Susi Sánchez"
        ],
        "year": 2024,
        "duration": 104,
        "country": "Perú",
        "genres": [
            "Drama"
        ],
        "synopsis": "Lucía y Aurora están a punto de dejar su país junto a su madre, y necesitan que su padre ausente, Carlos, firme los documentos de salida. En una época en la que irse del país significaba irse para siempre, Carlos siente la necesidad de recuperar su lugar y el amor de sus hijas.",
        "screenings": []
    },
    {
        "id": "yana-wara-2023",
        "title": "Yana Wara",
        "originalTitle": "Yana Wara",
        "poster": "images/yana-wara-2023.jpg",
        "director": "Óscar Catacora, Tito Catacora",
        "cast": [
            "Cecilio Quispe",
            "Irma D. Percca",
            "José D. Calisaya",
            "Juan Choquehuanca",
            "Luz Diana Mamani"
        ],
        "year": 2023,
        "duration": 104,
        "country": "Perú",
        "genres": [
            "Drama",
            "Terror",
            "Misterio"
        ],
        "synopsis": "La Justicia Comunal acusa a don Evaristo, de 80 años de edad, por el asesinato de su nieta Yana-Wara, de 13 años de edad. Durante la audiencia, todos se enteran de la trágica historia de esta joven, quien, a causa de la violencia de género, empieza a tener visiones aterradoras tras haber sido tocada por los espíritus malignos que habitan en los lugares prohibidos del Ande.",
        "screenings": []
    },
    {
        "id": "manco-capac-2021",
        "title": "Manco Cápac",
        "originalTitle": "Manco Cápac",
        "poster": "images/manco-capac-2021.jpg",
        "director": "Henry Vallejo",
        "cast": [
            "Daby Huaywa",
            "Gaby Huayhua",
            "Jesús Luque Colque",
            "Mario Velásquez",
            "Sol Calayatud"
        ],
        "year": 2021,
        "duration": 92,
        "country": "Perú",
        "genres": [
            "Drama"
        ],
        "synopsis": "Elisban llega a la ciudad de Puno demasiado tarde para encontrar a su amigo Hermógenes, con quien debería trabajar. Sin hogar y sin dinero, sobrevive de pequeños trabajos inestables, en una ciudad que agudiza su soledad a cada paso. La inercia de continuar caminando puede llevarlo a un mejor destino.",
        "screenings": []
    },
    {
        "id": "winaypacha-2017",
        "title": "Wiñaypacha",
        "originalTitle": "Wiñaypacha",
        "poster": "images/winaypacha-2017.jpg",
        "director": "Óscar Catacora",
        "cast": [
            "Rosa Nina",
            "Vicente Catacora"
        ],
        "year": 2017,
        "duration": 88,
        "country": "Perú",
        "genres": [
            "Drama"
        ],
        "synopsis": "Esta es la historia de Willka y Phaxsi, una pareja de ancianos de más de ochenta años que viven abandonados en un lugar remoto de los Andes del Perú, a más de cinco mil metros de altura. Enfrentan la miseria y el inclemente paso del tiempo, rogando a sus dioses para que por fin llegue su único hijo a rescatarlos.",
        "screenings": []
    },
    {
        "id": "cuelgamuros-una-historia-inexplicable-2026",
        "title": "Cuelgamuros: Una historia inexplicable",
        "originalTitle": "Cuelgamuros: Una historia inexplicable",
        "poster": "images/cuelgamuros-una-historia-inexplicable-2026.jpg",
        "director": "Pepe Galán",
        "cast": [],
        "year": 2026,
        "duration": 101,
        "country": "España",
        "genres": [
            "Documental"
        ],
        "synopsis": "En los años 60, un cruce de circunstancias permiten que el hijo de una familia represaliada por el franquismo acabe en el colegio-escolanía de niños cantores del Valle de Cuelgamuros, un capricho del dictador, recinto construido en gran parte por presos políticos republicanos. La geopolítica internacional une el interés de esa dictadura por romper su aislamiento, con el de Occidente por instalar una serie de bases militares en plena Guerra Fría. Al poco de la inauguración, llega a Cuelgamuros un destacado magnate japonés que posibilita una gira de conciertos de los niños cantores por el país del sol naciente lo que, al enterarse por un familiar, atrae la atención de aquel niño de un barrio obrero. Años más tarde, su familia rompe el silencio e informa a su joven hijo de las crímenes y calamidades sufridas como represaliados por la dictadura. A partir de ahí, Pepe comienza a documentar aquello de lo que entonces nadie hablaba: los crímenes impunes de la dictadura.",
        "screenings": []
    },
    {
        "id": "todo-lo-que-fuimos-2024",
        "title": "Todo lo que fuimos",
        "originalTitle": "All That We Were",
        "poster": "images/todo-lo-que-fuimos.jpg",
        "director": "Cherien Dabis",
        "cast": [
            "Adam Bakr",
            "Cherien Dabis",
            "Mohammed Bakri",
            "Saleh Bakri"
        ],
        "year": 2024,
        "duration": 145,
        "country": "Palestina",
        "genres": [
            "Drama"
        ],
        "synopsis": "Durante una protesta en Cisjordania, un adolescente palestino se ve implicado en un conflicto que sacude la vida de toda su familia. Conmocionada, su madre Hanan narra la historia familiar que abarca tres generaciones durante 70 años, a través de las tensiones políticas y emocionales que les condujeron a tan fatídico momento.",
        "screenings": []
    },
    {
        "id": "pon-tu-alma-en-la-mano-y-anda-2026",
        "title": "Pon tu alma en la mano y anda",
        "originalTitle": "Pon tu alma en la mano y anda",
        "poster": "images/pon-tu-alma-en-la-mano-y-anda.jpg",
        "director": "Sepideh Farsi",
        "cast": [
            "Fatima Hassouna"
        ],
        "year": 2026,
        "duration": 113,
        "country": "Palestina",
        "genres": [
            "Documental"
        ],
        "synopsis": "La fotoperiodista palestina Fatima Hassouna documenta la vida en Gaza durante la invasión militar israelí. A través de su móvil se comunica a diario con Sepideh Farsi, quien transmite sus imágenes.",
        "screenings": []
    },
    {
        "id": "vals-con-bashir-2008",
        "title": "Vals con Bashir",
        "originalTitle": "Waltz with Bashir",
        "poster": "images/vals-con-bashir.jpg",
        "director": "Ari Folman",
        "cast": [],
        "year": 2008,
        "duration": 87,
        "country": "Israel",
        "genres": [
            "Animación",
            "Bélico",
            "Drama",
            "Documental"
        ],
        "synopsis": "Documental animado sobre la matanza de refugiados palestinos en Sabra y Chatila (Líbano) en 1982. Una noche, en un bar, un viejo amigo le cuenta a Folman una pesadilla recurrente en la que le persiguen siempre 26 perros.\n\nLos dos hombres llegan a la conclusión de que la pesadilla tiene que ver con una misión que realizaron para el ejército israelí durante la primera guerra con el Líbano a principios de los años ochenta. A Folman le sorprende el hecho de no recordar nada de ese periodo de su vida.\n\nIntrigado, decide hablar con viejos amigos y antiguos compañeros dispersados por el mundo entero. Necesita saber la verdad acerca de esa etapa y de sí mismo. Poco a poco sus recuerdos reaparecen bajo la forma de imágenes surrealistas.",
        "screenings": []
    },
    {
        "id": "no-other-land-2024",
        "title": "No Other Land",
        "originalTitle": "No Other Land",
        "poster": "images/no-other-land.jpg",
        "director": "Basel Adra, Hamdan Ballal, Rachel Szor, Yuval Abraham",
        "cast": [
            "Basel Adra",
            "Yuval Abraham",
            "Hamdan Ballal",
            "Rachel Szor"
        ],
        "year": 2024,
        "duration": 95,
        "country": "Palestina",
        "genres": [
            "Documental"
        ],
        "synopsis": "Basel Adra, joven activista palestino de Masafer Yatta, en Cisjordania, lucha desde su infancia contra la expulsión masiva de su comunidad por las autoridades israelíes. Documenta la erradicación a cámara lenta de los pueblos de su región natal, donde los soldados desplegados por el gobierno israelí derriban poco a poco las casas y expulsan a sus habitantes. En un momento dado, conoce a Yuval, un periodista israelí, que le apoya en sus esfuerzos. Surge así una improbable alianza. Pero la relación entre ambos se tensa por la enorme desigualdad que los separa: Basel vive bajo ocupación militar mientras que Yuval vive libremente y sin restricciones.",
        "screenings": [
            {
                "cinema": "Cines Embajadores",
                "date": "2026-12-21",
                "time": "20:00",
                "version": "Coloquio con Amnistía Internacional"
            }
        ]
    },
    {
        "id": "jason-x-2001",
        "title": "Jason X",
        "originalTitle": "Jason X",
        "poster": "images/jason-x-2001.jpg",
        "director": "James Isaac",
        "cast": [
            "Kane Hodder",
            "Lexa Doig",
            "Chuck Campbell",
            "Kristina Copeland",
            "Peter Mensah",
            "Mela Harper",
            "Dov Tiefenbach",
            "Jason Isaac"
        ],
        "year": 2001,
        "duration": 92,
        "country": "Estados Unidos",
        "genres": [
            "Terror",
            "Ciencia ficción",
            "Slasher"
        ],
        "synopsis": "En el siglo XXV, un grupo de jóvenes investigadores que exploran la Tierra (ahora inhabitable) descubre los cuerpos congelados del infame asesino Jason Voorhees y de una científica. Al llevarlos a su nave espacial de alta tecnología, Jason resucita y comienza una nueva y sanguinaria ola de asesinatos en el espacio exterior.",
        "screenings": []
    },
    {
        "id": "la-posesion-1981",
        "title": "La posesión",
        "originalTitle": "Possession",
        "poster": "images/possession-1981.jpg",
        "director": "Andrzej Żuławski",
        "cast": [
            "Isabelle Adjani",
            "Sam Neill",
            "Margit Carstensen",
            "Heinz Bennent",
            "Michael Hogben"
        ],
        "year": 1981,
        "duration": 124,
        "country": "Francia",
        "genres": [
            "Terror",
            "Drama",
            "Cine de culto"
        ],
        "synopsis": "Mark, un espía internacional, regresa a su hogar en Berlín Occidental tras una larga ausencia, solo para descubrir que su esposa Anna quiere el divorcio y desea abandonarlo por otro hombre. Lo que comienza como una dolorosa crisis matrimonial en medio de un clima político tenso pronto degenera en un descenso absoluto a la locura, el terror psicológico y el horror visceral.",
        "screenings": []
    },
    {
        "id": "proyecto-terror-1988",
        "title": "Proyecto: Terror",
        "originalTitle": "Night Terrors",
        "poster": "images/proyecto-terror-1988.jpg",
        "director": "Tobe Hooper",
        "cast": [
            "Robert Englund",
            "Ali Larter",
            "Marla Montgomery",
            "William Zabka",
            "Zoe Trilling"
        ],
        "year": 1993,
        "duration": 98,
        "country": "Estados Unidos",
        "genres": [
            "Terror"
        ],
        "synopsis": "Un descendiente del Marqués de Sade que lidera una secta satánica en el Cairo moderno planea un sacrificio humano utilizando a una joven estadounidense como parte de un antiguo ritual demoníaco, mientras un experto en la obra de Sade intenta detenerlos.",
        "screenings": []
    },
    {
        "id": "supersticion-1982",
        "title": "Superstición",
        "originalTitle": "Superstition",
        "poster": "images/superstition-1982.jpg",
        "director": "James W. Roberson",
        "cast": [
            "James Houghton",
            "Albert Salmi",
            "Lucinda Dooling",
            "Lynn Carlin",
            "Larry Pennell",
            "Janie Adams"
        ],
        "year": 1982,
        "duration": 85,
        "country": "Estados Unidos",
        "genres": [
            "Terror"
        ],
        "synopsis": "Una serie de muertes violentas y espeluznantes comienzan a sucederse en torno a una antigua mansión situada junto a un lago, propiedad de una misteriosa anciana que muchos consideran una bruja. Una maldición ancestral parece estar cobrándose la vida de todo aquel que se atreve a pisar el lugar.",
        "screenings": []
    },
    {
        "id": "angustia-en-el-hospital-central-1982",
        "title": "Angustia en el hospital central",
        "originalTitle": "Visiting Hours",
        "poster": "images/angustia-en-el-hospital-central-1982.jpg",
        "director": "Jean-Claude Lord",
        "cast": [
            "Michael Ironside",
            "Lee Grant",
            "Linda Purl",
            "William Shatner",
            "Lenore Zann",
            "Harvey Atkin"
        ],
        "year": 1982,
        "duration": 105,
        "country": "Canadá",
        "genres": [
            "Terror",
            "Intriga",
            "Slasher"
        ],
        "synopsis": "Un peligroso psicópata acecha a una periodista de la televisión, defensora de los derechos de las mujeres maltratadas, y se cuela en su casa atacándola. Tras ser ingresada en un hospital para recuperarse, el maníaco la perseguirá hasta las instalaciones médicas para rematar su plan.",
        "screenings": []
    },
    {
        "id": "fantasmas-de-marte-2001",
        "title": "Fantasmas de Marte",
        "originalTitle": "Ghosts of Mars",
        "poster": "images/fantasmas-de-marte-2001.jpg",
        "director": "John Carpenter",
        "cast": [
            "Natasha Henstridge",
            "Ice Cube",
            "Jason Statham",
            "Clea DuVall",
            "Pam Grier",
            "Joanna Cassidy"
        ],
        "year": 2001,
        "duration": 98,
        "country": "Estados Unidos",
        "genres": [
            "Ciencia ficción",
            "Acción",
            "Terror"
        ],
        "synopsis": "En el año 2176, Marte ha sido colonizado en gran parte y transformado en un planeta minero. La agente de policía Melanie Ballard forma parte de un pequeño equipo que viaja a un remoto puesto minero para trasladar a un peligroso criminal llamado Desolation Williams. Sin embargo, al llegar descubren que la colonia ha sido invadida por los despiadados espíritus de una antigua civilización marciana, que poseen los cuerpos de los mineros y buscan exterminar a todos los intrusos.",
        "screenings": []
    },
    {
        "id": "the-man-i-love-2026",
        "title": "The Man I Love",
        "originalTitle": "The Man I Love",
        "poster": "images/the-man-i-love-2026.jpg",
        "director": "Ira Sachs",
        "cast": [
            "Rami Malek",
            "Tom Sturridge",
            "Rebecca Hall",
            "Luther Ford",
            "Ebon Moss-Bachrach",
            "Iván Amaro Bullón",
            "Maisy Stella"
        ],
        "year": 2026,
        "duration": 95,
        "country": "Estados Unidos",
        "genres": [
            "Drama",
            "Romance"
        ],
        "synopsis": "En el Nueva York de finales de los años 80, un artista experimenta un momento extraordinario entre una grave enfermedad y la muerte. Un tiempo en el que la belleza y el amor aún son posibles.",
        "screenings": []
    },
    {
        "id": "ephemera-2026",
        "title": "Ephemera",
        "originalTitle": "Ephemera",
        "poster": "images/ephemera-2026.jpg",
        "director": "Shan Jiang",
        "cast": [
            "Yvonne Shuyu Zhang",
            "Shu-Yi"
        ],
        "year": 2026,
        "duration": 82,
        "country": "Estados Unidos",
        "genres": [
            "Drama",
            "Romance"
        ],
        "synopsis": "En el Shanghái pospandémico, dos mujeres —una que está a punto de marcharse y otra que se queda— comparten una intensa noche deambulando por la ciudad. Una tierna y conmovedora historia de amor queer donde la química, la conexión y las despedidas agridulces cobran vida.",
        "screenings": []
    },
    {
        "id": "camp-2025",
        "title": "Camp",
        "originalTitle": "Camp",
        "poster": "images/camp-2025.jpg",
        "director": "Avalon Fast",
        "cast": [
            "Zola Grimmer",
            "Alice Wordsworth",
            "Cherry Moore",
            "Lea Rose Sebastianis",
            "Ella Reece",
            "Austyn Van de Kamp"
        ],
        "year": 2025,
        "duration": 111,
        "country": "Canadá",
        "genres": [
            "Terror",
            "Drama"
        ],
        "synopsis": "Emily es la causante de dos tragedias al principio de su vida. Su padre le sugiere que vaya a un campamento para jóvenes con problemas para aliviar su sentimiento de culpa. Cuando Emily llega, es acogida por los demás monitores, que la aceptan tal como es y la envuelven en un velo de paz y perdón. Emily se encuentra a la vanguardia de un nuevo tipo de vida, pero hay una voz en el bosque que no puede ignorar, que le dice que vuelva a casa.",
        "screenings": []
    },
    {
        "id": "a-professora-de-frances-2026",
        "title": "A professora de francès",
        "originalTitle": "A Professora de Francês",
        "poster": "images/a-professora-de-frances-2026.jpg",
        "director": "Ricardo Alves Jr.",
        "cast": [
            "Grace Passô",
            "Jehnny Beth",
            "Pedro Goifman",
            "Elisa Lucinda",
            "Bárbara Colen"
        ],
        "year": 2026,
        "duration": 95,
        "country": "Brasil",
        "genres": [
            "Drama",
            "Thriller psicológico"
        ],
        "synopsis": "Graça vive en Belo Horizonte, donde imparte clases particulares de francés y convive con su novia francesa. Tras una emergencia de salud de su padre, regresa a la casa de su infancia en las afueras. Allí, una familia vecina que lidera una congregación religiosa local le ofrece apoyo. Mientras intentan devolverla a «su lugar», Graça queda atrapada en un mundo de intolerancia y fanatismo, lo que la conduce por un inquietante camino hacia la pérdida de la cordura.",
        "screenings": []
    },
    {
        "id": "seis-meses-en-el-edificio-rosa-con-azul-2026",
        "title": "Seis meses en el edificio rosa con azul",
        "originalTitle": "Seis meses en el edificio rosa con azul",
        "poster": "images/seis-meses-en-el-edificio-rosa-con-azul-2026.jpg",
        "director": "Bruno Santamaría Razo",
        "cast": [
            "Jade Reyes",
            "Sofía Espinosa",
            "Gabino Rodríguez",
            "Eduardo Ayala",
            "Teresita Sánchez",
            "Anuar Vera"
        ],
        "year": 2026,
        "duration": 105,
        "country": "México",
        "genres": [
            "Documental",
            "Drama"
        ],
        "synopsis": "Ciudad de México, principios de los años 90. El día que Bruno cumple 11 años se enamora de su mejor amigo, Vladimir. Esa noche, su padre recibe un diagnóstico de VIH positivo que transforma la vida familiar. Como en las canciones de salsa, su familia intenta cantar y bailar para espantar el dolor. Treinta años después, Bruno filma y reimagina la memoria de aquello que de niño no logró comprender del todo.",
        "screenings": []
    },
    {
        "id": "elephants-in-the-fog-2026",
        "title": "Elephants in the Fog",
        "originalTitle": "Elephants in the Fog",
        "poster": "images/elephants-in-the-fog-2026.jpg",
        "director": "Abinash Bikram Shah",
        "cast": [
            "Dura Sanjay Gupta",
            "Pushpa Thing Lama",
            "Aliz Ghimire",
            "Deepak Yadav",
            "Jasmine Bishwokarma"
        ],
        "year": 2026,
        "duration": 103,
        "country": "Nepal",
        "genres": [
            "Drama"
        ],
        "synopsis": "En un pueblo nepalí enclavado en el corazón de un bosque habitado por elefantes salvajes, Pirati, la matriarca de una comunidad kinnar, sueña con escapar para vivir con el hombre al que ama. Pero cuando una de sus hijas desaparece, debe investigar y elegir entre su deseo de libertad y sus responsabilidades para con su comunidad.",
        "screenings": []
    },
    {
        "id": "bearcave-2025",
        "title": "Bearcave",
        "originalTitle": "Bearcave",
        "poster": "images/bearcave-2025.jpg",
        "director": "Stergios Dinopoulos, Krysianna Papadakis",
        "cast": [
            "Chara Kyriazi",
            "Pamela Oikonomaki",
            "Sofia Linospori",
            "Vasso Gougara",
            "Lefteris Tsatsis"
        ],
        "year": 2025,
        "duration": 130,
        "country": "Grecia",
        "genres": [
            "Drama"
        ],
        "synopsis": "La agricultora Argyro y la manicurista Anneta son amigas íntimas en un pequeño pueblo griego, y cada una libra discretamente sus propias batallas frente a las expectativas sociales sobre las mujeres. Anneta, embarazada, quiere mudarse a la ciudad de Larisa —la capital de Tesalia, que tiene tres clubes y los tres son de striptease, como dice el chiste recurrente de la película— para vivir en casa de los padres de su novio policía, Giorgos. La familia de Argyro, que está enamorada de Anneta, la presiona para que se parezca más a su mejor amiga.",
        "screenings": []
    },
    {
        "id": "coward-2026",
        "title": "Coward",
        "originalTitle": "Coward",
        "poster": "images/coward-2026.jpg",
        "director": "Lukas Dhont",
        "cast": [
            "Emmanuel Macchia",
            "Valentin Campagne",
            "Jonas Wertz",
            "Jef Jacobs",
            "Mathieu Carpentier",
            "Anaël Fournier"
        ],
        "year": 2026,
        "duration": 120,
        "country": "Francia",
        "genres": [
            "Drama",
            "Bélico"
        ],
        "synopsis": "1916. Primera Guerra Mundial. Pierre es un joven soldado belga, recién llegado al frente, que está ansioso por demostrar su valía. Allí conoce a Francis, quien decide levantar el ánimo de sus compañeros montando un espectáculo teatral. En medio de la violencia, ambos hombres intentan encontrar la manera de escapar de la brutalidad de la guerra, aunque solo sea brevemente, mientras se cuestionan las nociones de heroísmo y cobardía.",
        "screenings": []
    },
    {
        "id": "taiga-2026",
        "title": "Taiga",
        "originalTitle": "Tiger",
        "poster": "images/taiga-2026.jpg",
        "director": "Anshul Chauhan",
        "cast": [
            "Takashi Kawaguchi",
            "Maho Nonami",
            "Kenzo Shirahama",
            "Yuya Endo",
            "Goro Sato",
            "Kosei Kudo"
        ],
        "year": 2026,
        "duration": 126,
        "country": "Japón",
        "genres": [
            "Drama"
        ],
        "synopsis": "Un masajista gay de 35 años se ve llevado al límite, a medida que su creciente conflicto con su hermana por la propiedad de unos bienes desdibuja la línea entre lo correcto y lo incorrecto.",
        "screenings": []
    },
    {
        "id": "nowhere-1997",
        "title": "Nowhere",
        "originalTitle": "Nowhere",
        "poster": "images/nowhere-1997.jpg",
        "director": "Gregg Araki",
        "cast": [
            "James Duval",
            "Rachel True",
            "Ryan Phillippe",
            "Heather Graham",
            "Shannen Doherty",
            "Rose McGowan"
        ],
        "year": 1997,
        "duration": 82,
        "country": "Estados Unidos",
        "genres": [
            "Drama",
            "Comedia negra",
            "Cine independiente"
        ],
        "synopsis": "Un grupo de jóvenes en plena época de drogas, en la que tomar ácido es la moda, comienza a experimentar. Pronto acabarán siendo esclavos de su propia locura, llegando a «estar presentes en abducciones alienígenas», olas de suicidios colectivos, actos de bisexualidad…",
        "screenings": []
    },
    {
        "id": "iron-boy-2026",
        "title": "Iron Boy",
        "originalTitle": "Le Corset",
        "poster": "images/iron-boy-2026.jpg",
        "director": "Louis Clichy",
        "cast": [
            "Alexandre Astier",
            "Rod Paradot",
            "Brune Moulin",
            "Dimitris Golas",
            "Gary Clichy",
            "Aurélie Vassort",
            "Jean-Pascal Zadi"
        ],
        "year": 2026,
        "duration": 90,
        "country": "Francia",
        "genres": [
            "Animación",
            "Drama",
            "Familiar"
        ],
        "synopsis": "Christophe, un chico de 11 años, intenta seguir los pasos de su padre ayudando en la granja familiar en la que viven. Pero todo cambia el día que tiene que llevar un corsé metálico por prescripción médica, que le obliga a desatender las tareas cotidianas de la granja. Este cambio repentino, sin embargo, dará a Christophe la oportunidad de descubrir nuevas pasiones como la natación o la música y hacer amistades que marcarán su vida para siempre.",
        "screenings": []
    },
    {
        "id": "con-hasan-en-gaza-2026",
        "title": "Con Hasan en Gaza",
        "originalTitle": "With Hasan in Gaza",
        "poster": "images/con-hasan-en-gaza-2026.jpg",
        "director": "Kamal Aljafari",
        "cast": [],
        "year": 2026,
        "duration": 90,
        "country": "Palestina",
        "genres": [
            "Documental"
        ],
        "synopsis": "Recientemente se han redescubierto tres cintas MiniDV de 2001 sobre la vida en Gaza. Estas imágenes son ahora testimonio de un lugar y un tiempo que ya no existen. Lo que comienza como la búsqueda de un antiguo compañero de prisión de 1989 -un hombre perdido en el tiempo y en la guerra- desemboca en un inesperado viaje por carretera desde el norte hasta el sur de Gaza, acompañado por Hasan, un guía local cuyo destino sigue siendo desconocido. A medida que la cámara se desplaza por las calles y paisajes de Gaza, capta momentos fugaces de la vida cotidiana, fragmentos de una realidad ahora irreversiblemente alterada. «Con Hasan en Gaza» transforma estas imágenes olvidadas en una reflexión cinematográfica sobre la memoria, la pérdida y el paso del tiempo, capturando una Gaza del pasado y unas vidas que tal vez nunca vuelvan a encontrarse.",
        "screenings": []
    },
    {
        "id": "los-cangrejos-2026",
        "title": "Los Cangrejos",
        "originalTitle": "Los Cangrejos",
        "poster": "images/los-cangrejos-2026.jpg",
        "director": "Rubén Seca",
        "cast": [],
        "year": 2026,
        "duration": 90,
        "country": "España",
        "genres": [
            "Documental"
        ],
        "synopsis": "La intersección entre la memoria nacional y la familiar se muestra en este documental que surge de un descubrimiento que realiza el cineasta tras la muerte de su abuelo: un cuaderno con las memorias de su bisabuelo Eloy, aprisionado en Soria durante la Guerra Civil por formar parte de la Confederación Nacional del Trabajo (CNT). Siguiendo las huellas de su camino revolucionario, ‘Los Cangrejos’ es un ejercicio de reconstrucción a partir de las voces silenciadas en una región que, aunque lejos del frente de batalla, lleva consigo la herida del olvido y el eco de la represión.",
        "screenings": [
            {
                "cinema": "Cine Estudio (Círculo de Bellas Artes)",
                "date": "2026-12-11",
                "time": "17:00"
            }
        ]
    },
    {
        "id": "la-llegada-2016",
        "title": "La llegada",
        "originalTitle": "Arrival",
        "poster": "images/la-llegada-2016.jpg",
        "director": "Denis Villeneuve",
        "cast": [
            "Amy Adams",
            "Jeremy Renner",
            "Forest Whitaker",
            "Michael Stuhlbarg",
            "Tzi Ma"
        ],
        "year": 2016,
        "duration": 116,
        "country": "Estados Unidos",
        "genres": [
            "Ciencia ficción",
            "Drama",
            "Intriga"
        ],
        "synopsis": "Cuando naves extraterrestres comienzan a llegar a la Tierra, los altos mandos militares piden ayuda a una experta lingüista (Amy Adams) para intentar averiguar si los alienígenas vienen en son de paz o suponen una amenaza. Poco a poco la mujer intentará aprender a comunicarse con los extraños invasores, poseedores de un lenguaje propio, para dar con la verdadera y misteriosa razón de la visita extraterrestre… Adaptación del relato corto «The Story of Your Life» del escritor Ted Chiang, ganador de los reconocidos premios de ciencia ficción Hugo y Nebula.",
        "screenings": []
    },
    {
        "id": "prisioneros-2013",
        "title": "Prisioneros",
        "originalTitle": "Prisoners",
        "poster": "images/prisioneros-2013.jpg",
        "director": "Denis Villeneuve",
        "cast": [
            "Hugh Jackman",
            "Jake Gyllenhaal",
            "Viola Davis",
            "Maria Bello",
            "Terrence Howard",
            "Melissa Leo",
            "Paul Dano"
        ],
        "year": 2013,
        "duration": 153,
        "country": "Estados Unidos",
        "genres": [
            "Thriller",
            "Intriga",
            "Drama"
        ],
        "synopsis": "Keller Dover se enfrenta a la peor de las pesadillas: Anna, su hija de seis años, ha desaparecido con su amiga Joy y, a medida que pasa el tiempo, el pánico lo va dominando. Desesperado, decide ocuparse personalmente del asunto. Pero, ¿hasta dónde está dispuesto a llegar para averiguar el paradero de su hija?",
        "screenings": []
    },
    {
        "id": "caravaggio-2025",
        "title": "Caravaggio",
        "originalTitle": "Caravaggio",
        "poster": "images/caravaggio-2025.jpg",
        "director": "David Bickerstaff, Phil Grabsky",
        "cast": [
            "Jack Bannell"
        ],
        "year": 2025,
        "duration": 100,
        "country": "Reino Unido",
        "genres": [
            "Documental"
        ],
        "synopsis": "Tras cinco años de producción, esta es la película más extensa jamás realizada sobre este artista revolucionario. Con el testimonio de primera mano del propio artista en vísperas de su misteriosa desaparición, esta película revela a Caravaggio como nunca antes. Con una muestra de sus obras maestras y testimonios de destacados expertos de todo el mundo, Caravaggio sumerge al público en las narrativas ocultas de la vida del artista, desentrañando las pistas incrustadas en su increíble arte.\n\nLas obras maestras de Caravaggio son algunas de las más reconocibles al instante. Nadie más utiliza su característica combinación de luz dramática, naturalismo intenso y figuras audaces e impactantes. Sus asombrosas pinturas han cautivado al público durante siglos.\n\nPero existe un misterio más profundo, uno que aún nos invita a explorar. ¿Qué revelan estas obras maestras sobre el hombre tras el pincel? Las intrigantes autorrepresentaciones en sus obras, a veces disimuladas, a veces a plena vista, ofrecen una ventana excepcional a su psique y sus luchas personales. Acompáñenos a desentrañar la historia de una de las figuras más brillantes, complejas y controvertidas de la historia.",
        "screenings": [
            {
                "cinema": "Cines Conde Duque",
                "date": "2027-01-14",
                "time": "19:00"
            }
        ]
    },
    {
        "id": "el-extranjero-1967",
        "title": "El extranjero",
        "originalTitle": "Lo straniero",
        "poster": "images/el-extranjero-1967.jpg",
        "director": "Luchino Visconti",
        "cast": [
            "Marcello Mastroianni",
            "Anna Karina",
            "Bernard Blier",
            "Alfred Adam",
            "Pierre Bertin",
            "Angela Luce",
            "Jacques Herlin",
            "Mimmo Palmara"
        ],
        "year": 1967,
        "duration": 104,
        "country": "Italia",
        "genres": [
            "Drama"
        ],
        "synopsis": "Argelia 1935. Mersault, un modesto empleado que vive y trabaja en Argel, recibe la noticia de la muerte de su madre. Después del funeral, encuentra a Marie, una mecanógrafa amiga suya, y comienza una relación con ella. Un vecino suyo, Raymond, un pícaro, le ofrece su amistad y le pide ayuda para vengarse de una chica árabe. Meursault, indiferente y dispuesto a todo, consiente y mata a sangre fría al hermano de la chica.",
        "screenings": []
    },
    {
        "id": "oca-2025",
        "title": "Oca",
        "originalTitle": "Oca",
        "poster": "images/oca-2025.jpg",
        "director": "Karla Badillo",
        "cast": [
            "Natalia Solián",
            "Cecilia Suárez",
            "Cristel Guadalupe Nuñez",
            "Leonardo Ortizgris",
            "Gerardo Trejoluna",
            "Raúl Briones",
            "Natalia Plascencia",
            "Gabriela Nuñez",
            "Enrique Arreola"
        ],
        "year": 2025,
        "duration": 109,
        "country": "México",
        "genres": [
            "Drama",
            "Comedia",
            "Road Movie"
        ],
        "synopsis": "Rafaela es una joven monja que pertenece a una congregación precaria, casi extinta. Desde hace tiempo hay un sueño incompleto y recurrente que le ronda en la cabeza. Al tiempo, es enviada a un pueblo cercano en busca del nuevo arzobispo. En el camino, vivirá encuentros extraordinarios que la harán avanzar o retroceder.",
        "screenings": []
    },
    {
        "id": "deseo-2026",
        "title": "Deseo",
        "originalTitle": "Deseo",
        "poster": "images/deseo-2026.jpg",
        "director": "Teresa Simone",
        "cast": [
            "Ludwika Paleta",
            "Óscar Casas",
            "José María Yazpik",
            "Leonardo Ortizgris",
            "Jaydy Michel"
        ],
        "year": 2026,
        "duration": 98,
        "country": "México",
        "genres": [
            "Drama",
            "Thriller",
            "Romance"
        ],
        "synopsis": "Lucero, una exitosa abogada, lo tiene todo: una vida lujosa, un marido devoto y dos hijos perfectos. Pero en el fondo esconde una profunda insatisfacción, un vacío que la empuja a buscar riesgo y pasión. Cuando Matías, un joven y atractivo entrenador de natación contratado por su marido, irrumpe en sus vidas, Lucero se ve envuelta en una relación arriesgada y absorbente. A medida que el secretismo, el deseo y los celos se apoderan de ellos, los límites familiares comienzan a desmoronarse, atrapando a madre e hija en un peligroso triángulo emocional que amenaza con destruir todo lo que Lucero ha construido.",
        "screenings": []
    },
    {
        "id": "en-el-camino-2025",
        "title": "En el camino",
        "originalTitle": "En el camino",
        "poster": "images/en-el-camino-2025.jpg",
        "director": "David Pablos",
        "cast": [
            "Victor Prieto",
            "Osvaldo Sánchez",
            "Victor Manuel Aguirre",
            "Mariano López Sosa",
            "Giovanni Ontiveros",
            "Héctor Cárdenas"
        ],
        "year": 2025,
        "duration": 93,
        "country": "México",
        "genres": [
            "Drama",
            "Thriller",
            "Road Movie"
        ],
        "synopsis": "Veneno, un joven vagabundo rebelde, frecuenta restaurantes de carretera donde se acuesta con camioneros. Con una necesidad urgente de que alguien le lleve, conoce a Muñeco, un conductor duro y reservado. Convence a Muñeco para que le adentre en el hipermasculino mundo del transporte a larga distancia a través del norte de México. Mientras viajan juntos creándose una inesperada intimidad entre ellos, las sombras del pasado de Veneno resurgen, poniendo en peligro la vida de ambos.",
        "screenings": []
    },
    {
        "id": "el-guardian-2025",
        "title": "El guardián",
        "originalTitle": "El guardián",
        "poster": "images/el-guardian-2025.jpg",
        "director": "Nuria Ibáñez Castañeda",
        "cast": [
            "Basilio Moncada",
            "Gerardo Trejoluna",
            "Blake Webb",
            "Martín Peralta",
            "Ernesto Rocha"
        ],
        "year": 2025,
        "duration": 102,
        "country": "México",
        "genres": [
            "Drama"
        ],
        "synopsis": "Basilio es contratado para limpiar una playa en Bahía de los Ángeles, México, recogiendo basura de turistas, en su mayoría estadounidenses. A pesar de la belleza del lugar y de la amabilidad de los lugareños, su empleador no le ha pagado en dos meses. Necesita dinero para regresar con su familia a Estados Unidos, de donde fue deportado hace tres años, pero se niega a renunciar. En este paraíso prolifera la pesca ilegal de totoaba, la llamada 'cocaína del mar'. Cuando Basilio denuncia a un pescador, su sueño se convierte en pesadilla.",
        "screenings": []
    },
    {
        "id": "juana-2025",
        "title": "Juana",
        "originalTitle": "Juana",
        "poster": "images/juana-2025.jpg",
        "director": "Daniel Giménez Cacho",
        "cast": [
            "Diana Sedano",
            "Margarita Sanz",
            "Arturo Ríos",
            "Nailea Norvind",
            "Antonio Fortier",
            "Ángeles Cruz"
        ],
        "year": 2025,
        "duration": 101,
        "country": "México",
        "genres": [
            "Drama",
            "Thriller"
        ],
        "synopsis": "Ciudad de México. Juana, de 45 años, es una periodista solitaria que lidia con su monótona existencia trabajando en el periódico Siglo XXI y visitando a su madre senil. Durante más de una década, Juana ha dominado el arte de enterrar sus traumas hasta que un nombre los trae de vuelta, Pedro Núñez, político corrupto y principal sospechoso de una red de pornografía infantil, y los asesinatos de Armando, su novio, y Joaquín, su colega. Esto despierta en Juana una fuerza que creía olvidada. Hará todo lo posible por obtener justicia.",
        "screenings": [
            {
                "cinema": "Casa de México",
                "date": "2026-12-11",
                "time": "19:00"
            }
        ]
    },
    {
        "id": "dreams-2025",
        "title": "Dreams",
        "originalTitle": "Dreams",
        "poster": "images/dreams-2025.jpg",
        "director": "Michel Franco",
        "cast": [
            "Jessica Chastain",
            "Isaac Hernández",
            "Rupert Friend",
            "Marshall Bell",
            "Jim Anderson",
            "Eligio Meléndez"
        ],
        "year": 2025,
        "duration": 100,
        "country": "México",
        "genres": [
            "Drama",
            "Romance"
        ],
        "synopsis": "El romance florece entre una acaudalada dama de la alta sociedad y un joven bailarín de ballet mexicano. Creyendo que su amante le apoyará, él cruza la frontera para perseguir sus sueños en San Francisco. Pero cuando la ambición y el amor chocan con la dura realidad, él debe enfrentarse a la verdadera naturaleza de su relación.",
        "screenings": [
            {
                "cinema": "Casa de México",
                "date": "2026-12-12",
                "time": "19:00"
            }
        ]
    },
    {
        "id": "cafe-chairel-2025",
        "title": "Café Chairel",
        "originalTitle": "Café Chairel",
        "poster": "images/cafe-chairel-2025.jpg",
        "director": "Fernando Barreda Luna",
        "cast": [
            "Tessa Ia",
            "Mauricio Isaac",
            "Hernan Del Riego",
            "Leonel Deluglio"
        ],
        "year": 2025,
        "duration": 110,
        "country": "México",
        "genres": [
            "Comedia",
            "Drama",
            "Comedia dramática"
        ],
        "synopsis": "Dos personas solitarias se cruzan mientras trabajan en una cafetería. Aún con personalidades opuestas, ambos quieren sacar adelante el negocio que utilizan como conducto para curar sus heridas, aunque no sepan nada de café.",
        "screenings": [
            {
                "cinema": "Casa de México",
                "date": "2026-12-17",
                "time": "19:00"
            }
        ]
    },
    {
        "id": "adios-amor-2025",
        "title": "Adiós, amor",
        "originalTitle": "Adiós, amor",
        "poster": "images/adios-amor-2025.jpg",
        "director": "Indra Villaseñor Amador",
        "cast": [
            "Ernesto Rocha",
            "Nick Angiuly",
            "Margarita Higuera",
            "Maggy González",
            "Paola Castillo"
        ],
        "year": 2025,
        "duration": 100,
        "country": "México",
        "genres": [
            "Romance",
            "Drama"
        ],
        "synopsis": "Tras diez años como inmigrante ilegal, Chuy es deportado y debe volver al pueblito pesquero de Sinaloa del que es originario. Las drogas y el narco se han apoderado del lugar y todos sobrellevan sus vidas acostumbrados a la violencia. Chano, su primer amor, es ahora un temido sicario. En medio de un entorno hostil, el romance entre ellos resurge y Chuy debe elegir entre Chano y la vida que realmente desea llevar.",
        "screenings": [
            {
                "cinema": "Casa de México",
                "date": "2026-12-18",
                "time": "19:00"
            }
        ]
    },
    {
        "id": "andy-2026",
        "title": "Andy",
        "originalTitle": "Andy",
        "poster": "images/andy-2026.jpg",
        "director": "Román Parrado",
        "cast": [
            "Leslie Vázquez Gómez",
            "Emiliano López Quintana",
            "Carmen Coronado",
            "Carlos García",
            "Osvaldo Sánchez"
        ],
        "year": 2026,
        "duration": 107,
        "country": "España",
        "genres": [
            "Drama"
        ],
        "synopsis": "En la oscuridad de un gigantesco patio ferroviario mexicano, Andy, una niña de 12 años, emprende un peligroso viaje hacia Estados Unidos. A su lado está Fernando, un niño de 10 años con quien entabla una amistad forjada entre trenes de carga, redadas migratorias y refugios improvisados. Su objetivo: llegar a la frontera y reencontrarse con su madre, a quien no ha visto desde hace seis años.",
        "screenings": [
            {
                "cinema": "Casa de México",
                "date": "2026-12-19",
                "time": "19:00"
            }
        ]
    },
    {
        "id": "cocino-cuando-te-extrano-2022",
        "title": "Cocino cuando te extraño",
        "originalTitle": "Cocino cuando te extraño",
        "poster": "images/cocino-cuando-te-extrano-2022.jpg",
        "director": "Andres Ibañez Diaz Infante, Alejandro Díaz San Vicente",
        "cast": [],
        "year": 2022,
        "duration": 51,
        "country": "México",
        "genres": [
            "Documental"
        ],
        "synopsis": "Tres familias separadas por la migración se mantienen unidas por la fuerza de sus raíces y sus tradiciones, dos elementos expresados a través de la comida y el acto de compartir la mesa. Los platillos que preparan dejan huella en sus familias.",
        "screenings": []
    },
    {
        "id": "lejos-de-los-arboles-2026",
        "title": "Lejos de los árboles",
        "originalTitle": "Lejos de los árboles",
        "poster": "images/lejos-de-los-arboles-2026.jpg",
        "director": "Meritxell Colell",
        "cast": [
            "Angélica Castelló",
            "José Luis López Cama",
            "Teresita Sánchez",
            "Caterina Ramírez",
            "Ainet Jounou",
            "Anna Muxart"
        ],
        "year": 2026,
        "duration": 121,
        "country": "España",
        "genres": [
            "Drama"
        ],
        "synopsis": "Adela, una artista sonora mexicana, viaja desde la selva hasta los Andes peruanos junto a Lucho (guía y traductor). Siguiendo el legado de su abuelo —un republicano exiliado en México—, teje un mapa sonoro de lenguas en peligro de extinción. Cuando irrumpe el miedo a la muerte, la realidad se fractura. El viaje se transforma en un tránsito íntimo que la enfrenta a la memoria, el duelo, el desarraigo y la identidad.",
        "screenings": [
            {
                "cinema": "Cines Embajadores",
                "date": "2026-12-12",
                "time": "11:45",
                "version": "Coloquio con Marianela Vega (presencial) y Meritxell Colell (online)"
            },
            {
                "cinema": "Cineteca Madrid",
                "date": "2026-12-24",
                "time": "20:00",
                "version": "Con la presencia de la directora"
            },
            {
                "cinema": "Cineteca Madrid",
                "date": "2026-12-18",
                "time": "20:00",
                "version": "Con la presencia de la directora"
            },
            {
                "cinema": "Cineteca Madrid",
                "date": "2026-12-19",
                "time": "20:00",
                "version": "Con la presencia de la directora"
            },
            {
                "cinema": "Cine Estudio (Círculo de Bellas Artes)",
                "date": "2026-12-11",
                "time": "22:00"
            },
            {
                "cinema": "Cine Estudio (Círculo de Bellas Artes)",
                "date": "2026-12-19",
                "time": "21:45",
                "version": "Presentación"

            }
        ]
    },
    {
        "id": "cima-proyecta-25n-cortos-contra-las-violencias-2026",
        "title": "CIMA Proyecta: 25-N Cortos contra las violencias",
        "originalTitle": "CIMA Proyecta: 25-N Cortos contra las violencias",
        "poster": "images/cima-proyecta-25n-cortos-contra-las-violencias.jpg",
        "director": "Varias autoras",
        "cast": [],
        "year": 2026,
        "duration": 85,
        "country": "España",
        "genres": [
            "Cortometrajes",
            "Documental",
            "Ficción"
        ],
        "synopsis": "Con motivo del Día Internacional de la Eliminación de la Violencia contra la Mujer, la sesión de CIMA Proyecta pone el foco en cuatro historias que evidencian diferentes tipos de violencia machista, en el marco del ciclo “Piezas para otra historia del cine español” (con la colaboración del Ayuntamiento de Madrid y Cineteca Madrid). El programa incluye:\n\n1) «Suc de Síndria» (Irene Moray, 2019): Bàrbara y Pol pasan unos días de vacaciones en plena naturaleza con un grupo de amigos; entre lágrimas y risas, y con el apoyo de Pol, Bàrbara aprende a soltarse, sanar viejas heridas y redefinir su sexualidad.\n\n2) «Tótem Loba» (Verónica Echegui, 2020): Estíbaliz acepta la invitación de su amiga Raquel para ir a las fiestas de su pueblo; lo que parece un fin de semana divertido se revela como una pesadilla al descubrir que allí la tradición es que los hombres se disfracen de lobos y salgan a cazar mujeres durante la noche.\n\n3) «Harta» (Júlia de Paz, 2021): Carmela, una niña de doce años, es obligada el día de su cumpleaños a verse con su padre en un centro de encuentro familiar, debido a la sentencia por violencia de género que este tiene sobre su madre.\n\n4) «Ava» (Mabel Lozano, 2023): Ava es una adolescente que coge el metro para ir al instituto; cuando su madre la llama para preguntarle qué tal le ha ido el día, el móvil está apagado y Ava nunca llegó al instituto esa mañana.",
        "screenings": []
    },
    {
        "id": "las-casas-en-mi-2026",
        "title": "Las casas en mí",
        "originalTitle": "Las casas en mí",
        "poster": "images/las-casas-en-mi-2026.jpg",
        "director": "Leon Guallart",
        "cast": [
            "Leon Guallart"
        ],
        "year": 2026,
        "duration": 92,
        "country": "España, EE. UU., México, Países Bajos",
        "genres": [
            "Documental",
            "Biográfico",
            "Música"
        ],
        "synopsis": "Las casas en mí es un retrato sin filtros del músico Leon Guallart en un debut sin precedentes: una gira mundial por 40 espacios icónicos de la arquitectura del siglo XX, incluyendo obras de Wright, Mies y Gaudí. Más allá de la magnitud del hito, la película expone el riesgo económico, la incertidumbre y la soledad que exige emprender en el arte hoy. Un viaje honesto sobre la ambición, la identidad y la determinación para lograr un proyecto imposible.",
        "screenings": []
    },
    {
        "id": "el-milagro-2026",
        "title": "El milagro",
        "originalTitle": "El milagro",
        "poster": "images/el-milagro-2026.jpg",
        "director": "David Varela",
        "cast": [
            "Lola Martínez Rojo"
        ],
        "year": 2026,
        "duration": 80,
        "country": "España",
        "genres": [
            "Documental",
            "Melodrama"
        ],
        "synopsis": "Lola y David se casaron hace 12 años. Su viaje de novios fue en parte una excusa para encarar un nuevo proyecto cinematográfico; una película inviable que se apodera de David a medida que recorren Oriente Medio y la India. Lola no entiende ni acepta el comportamiento obsesivo de David, inmersa como está en una incontenible necesidad de ser madre. El viaje se puebla entonces de fantasmas, personajes desdoblados y apariciones del futuro.\n\nEl milagro es un melodrama relativamente autobiográfico, en formato documental y basado en hechos soñados.",
        "screenings": [
            {
                "cinema": "Cineteca Madrid",
                "date": "2026-12-16",
                "time": "19:30",
                "version": "Con la presencia de David Varela y Lola Martínez Rojo, protagonista y coguionista"
            },
            {
                "cinema": "Cineteca Madrid",
                "date": "2026-12-17",
                "time": "19:30"
            },
            {
                "cinema": "Cineteca Madrid",
                "date": "2026-12-18",
                "time": "19:30"
            }
        ]
    },
    {
        "id": "mas-que-una-casa-2026",
        "title": "Más que una casa",
        "originalTitle": "Más que una casa",
        "poster": "images/mas-que-una-casa-2026.jpg",
        "director": "Amaia Aldamiz-Echevarría",
        "cast": [],
        "year": 2026,
        "duration": 80,
        "country": "México",
        "genres": [
            "Documental"
        ],
        "synopsis": "En las periferias desbordadas de las ciudades mexicanas, enormes urbanizaciones de vivienda social surgen y se venden a familias trabajadoras como el sueño de la casa propia. Pensados para una mano de obra mal pagada, estos complejos no tardan en mostrar su cara más dura: el aislamiento, el abandono de las promotoras y de las instituciones que los levantaron, el fraude inmobiliario y la violencia que los ha llevado a las páginas de sucesos.\n\nY, sin embargo, en ellos late una vida inesperada. De la mano de vecinos de tres regiones del país, la película observa cómo pequeños gestos cotidianos convierten viviendas anónimas en hogares, tiendas, escuelas o iglesias, y urbanizaciones aisladas en comunidades. Más que una casa es una meditación sobre la capacidad humana de construir pertenencia en los lugares más insospechados y sobre el derecho a la ciudad en el corazón del México contemporáneo.",
        "screenings": [
            {
                "cinema": "Cineteca Madrid",
                "date": "2026-12-18",
                "time": "19:30",
                "version": "Coloquio posterior con la directora"
            }
        ]
    },
    {
        "id": "silvia-criatura-2018-2021",
        "title": "Silvia + Criatura",
        "originalTitle": "Silvia + Criatura",
        "poster": "images/silvia-criatura.jpg",
        "director": "María Silvia Esteve",
        "cast": [],
        "year": "2018-2021",
        "duration": 119,
        "country": "Argentina",
        "genres": [
            "Documental",
            "Cortometrajes",
            "Drama"
        ],
        "synopsis": "Programa doble dirigido por María Silvia Esteve que incluye:\n\n1. Criatura (Argentina-Suiza, 2021, 16'): En las profundidades de su mente, el dolor toma la forma de una criatura. Una relación amorosa desata la oscuridad que lleva dentro, para evocarla en el mundo real, un mundo de sombras. Ganadora del Pardino d’oro al Mejor Cortometraje de Autor en el Festival de Locarno, Criatura es una experiencia sensorial, un viaje hacia aquello que duele. Es un vistazo a los demonios silenciados durante tantos años que, hoy, pugnan por salir a la superficie.\n\n2. Silvia (Argentina-Chile, 2018, 103'): Una crónica familiar poética en la que la hija de un diplomático y sus dos hermanas intentan comprender el gran drama que marcó la vida de su madre. La película aborda todo lo que palpita bajo las omisiones, las desviaciones que surgen al intentar recomponer la memoria de Silvia. Parte documental, parte remontaje, las piezas del pasado se acentúan, se difuminan, se congelan y se reproducen al revés hasta que la crónica familiar se convierte en un drama universal que plantea preguntas sobre la memoria, la verdad, las ilusiones y las apariencias, así como sobre la naturaleza de las relaciones entre padres e hijos.",
        "screenings": [
            {
                "cinema": "Cineteca Madrid",
                "date": "2026-12-19",
                "time": "19:30",
                "version": "Con la presencia de María Silvia Esteve"
            }
        ]
    },
    {
        "id": "mailin-the-spiral-2022-2025",
        "title": "Mailin + The Spiral",
        "originalTitle": "Mailin + The Spiral",
        "poster": "images/mailin-the-spiral.jpg",
        "director": "María Silvia Esteve",
        "cast": [],
        "year": "2022-2025",
        "duration": 108,
        "country": "Argentina",
        "genres": [
            "Documental",
            "Cortometrajes",
            "Drama"
        ],
        "synopsis": "Programa doble dirigido por María Silvia Esteve que incluye:\n\n1. The Spiral (Argentina, 2022, 19'): “No estoy loca, solo tengo el corazón roto” aparece en texto amarillo neón sobre una espiral arcoíris caleidoscópica. Una sinfonía caótica compuesta por imágenes hipnóticas y mensajes de voz de WhatsApp, narrada por una protagonista sin nombre al borde de un ataque de pánico relacionado con la salud, da lugar a una impactante exploración de la ansiedad, la identidad y de cómo encontramos un sentido de hogar.\n\n2. Mailin (Argentina-Francia-Rumanía, 2025, 89'): Mientras le cuenta un cuento antes de dormir a su hija, Mailin recompone sus recuerdos. Lo que podría haber sido un cuento de hadas resulta ser la historia de una niña que sufrió abusos por parte de un sacerdote durante 15 años. Es un largo camino hacia la sanación y la justicia, pero también la oportunidad de ofrecerle a su hija la infancia que ella nunca tuvo.",
        "screenings": [
            {
                "cinema": "Cineteca Madrid",
                "date": "2026-12-20",
                "time": "19:30",
                "version": "Con la presencia de María Silvia Esteve"
            }
        ]
    },
    {
        "id": "los-telenecos-conquistan-manhattan-1984",
        "title": "Los Teleñecos conquistan Manhattan",
        "originalTitle": "The Muppets Take Manhattan",
        "poster": "images/los-telenecos-conquistan-manhattan-1984.jpg",
        "director": "Frank Oz",
        "cast": [],
        "year": 1984,
        "duration": 94,
        "country": "EE. UU.",
        "genres": [
            "Comedia",
            "Musical",
            "Familiar"
        ],
        "synopsis": "Kermit y sus amigos viajan a Nueva York con la firme intención de estrenar en Broadway su exitoso musical universitario. Sin embargo, la dura realidad de la gran ciudad y las dificultades para encontrar un productor que les abra las puertas pondrán a prueba su entusiasmo y la solidez del grupo.",
        "screenings": [
            {
                "cinema": "Cineteca Madrid",
                "date": "2026-12-26",
                "time": "18:00"
            }
        ]
    },
    {
        "id": "los-telenecos-en-cuento-de-navidad-1992",
        "title": "Los Teleñecos en Cuento de Navidad",
        "originalTitle": "The Muppet Christmas Carol",
        "poster": "images/los-telenecos-en-cuento-de-navidad-1992.jpg",
        "director": "Brian Henson",
        "cast": [
            "Michael Caine"
        ],
        "year": 1992,
        "duration": 84,
        "country": "EE. UU.",
        "genres": [
            "Comedia",
            "Fantasía",
            "Musical",
            "Familiar"
        ],
        "synopsis": "Adaptación del clásico cuento de Charles Dickens protagonizada por los entrañables Teleñecos y el actor Michael Caine en el papel de Ebenezer Scrooge. Durante la noche de Navidad, el avaro y solitario Scrooge recibe la visita de los fantasmas de las navidades pasadas, presentes y futuras, quienes le llevarán a reflexionar sobre su vida y a redimir su corazón antes de que sea demasiado tarde.",
        "screenings": [
            {
                "cinema": "Cineteca Madrid",
                "date": "2026-12-29",
                "time": "18:00"
            }
        ]
    },
    {
        "id": "los-telenecos-en-la-isla-del-tesoro-1996",
        "title": "Los Teleñecos en la Isla del Tesoro",
        "originalTitle": "Muppet Treasure Island",
        "poster": "images/los-telenecos-en-la-isla-del-tesoro-1996.jpg",
        "director": "Brian Henson",
        "cast": [
            "Tim Curry"
        ],
        "year": 1996,
        "duration": 99,
        "country": "EE. UU.",
        "genres": [
            "Aventuras",
            "Comedia",
            "Musical",
            "Familiar"
        ],
        "synopsis": "Divertida adaptación del clásico de Robert Louis Stevenson protagonizada por los famosos Teleñecos junto al actor Tim Curry en el papel del pirata Long John Silver. El joven Jim Hawkins se hace con un codiciado mapa del tesoro y se embarca en un galeón rumbo a una isla desierta, sin saber que gran parte de la tripulación está formada por piratas amotinados liderados por el carismático Silver.",
        "screenings": [
            {
                "cinema": "Cineteca Madrid",
                "date": "2026-12-30",
                "time": "18:00"
            }
        ]
    },
    {
        "id": "los-muppets-2011",
        "title": "Los Muppets",
        "originalTitle": "The Muppets",
        "poster": "images/los-muppets-2011.jpg",
        "director": "James Bobin",
        "cast": [
            "Jason Segel",
            "Amy Adams"
        ],
        "year": 2011,
        "duration": 98,
        "country": "EE. UU.",
        "genres": [
            "Comedia",
            "Musical",
            "Familiar"
        ],
        "synopsis": "Durante unas vacaciones en Los Ángeles, Walter, el mayor fan de los Muppets del mundo, junto a sus amigos Gary y Mary, descubre que el magnate del petróleo Tex Richman planea demoler el histórico teatro de los Muppets para perforar y extraer petróleo. Para evitarlo, los tres humanos ayudarán a la Rana Gustavo a reunir de nuevo a toda la banda —que se encuentra dispersa— y organizar un telemaratón benéfico con el que recaudar los diez millones de dólares necesarios para salvar el edificio.",
        "screenings": [
            {
                "cinema": "Cineteca Madrid",
                "date": "2027-01-02",
                "time": "18:00"
            }
        ]
    },
    {
        "id": "el-tour-de-los-muppets-2014",
        "title": "El tour de los Muppets",
        "originalTitle": "Muppets Most Wanted",
        "poster": "images/el-tour-de-los-muppets-2014.jpg",
        "director": "James Bobin",
        "cast": [
            "Ricky Gervais",
            "Tina Fey",
            "Ty Burrell"
        ],
        "year": 2014,
        "duration": 112,
        "country": "EE. UU.",
        "genres": [
            "Comedia",
            "Musical",
            "Familiar"
        ],
        "synopsis": "Mientras disfrutan de una exitosa gira mundial con todas las localidades agotadas por los mejores teatros de Europa, los Muppets se ven involuntariamente envueltos en una trama criminal internacional. El responsable es Constantine, el delincuente más buscado del mundo —que es idéntico a la Rana Gustavo—, y su maquiavélico secuaz Dominic Badguy.",
        "screenings": [
            {
                "cinema": "Cineteca Madrid",
                "date": "2027-01-03",
                "time": "18:00"
            }
        ]
    },
    {
        "id": "temblores-1990",
        "title": "Temblores",
        "originalTitle": "Tremors",
        "poster": "images/temblores-1990.jpg",
        "director": "Ron Underwood",
        "cast": [
            "Kevin Bacon",
            "Fred Ward",
            "Finn Carter",
            "Michael Gross",
            "Reba McEntire"
        ],
        "year": 1990,
        "duration": 96,
        "country": "EE. UU.",
        "genres": [
            "Terror",
            "Comedia",
            "Ciencia ficción",
            "Acción"
        ],
        "synopsis": "En la pequeña localidad de Perfection, Nevada, algo está a punto de surgir del subsuelo con ganas de devorarlo todo. Los pocos habitantes del pueblo pelearán con uñas y dientes en una de las mejores y más divertidas monster movies de los 80/90 (se estrenó en pleno cambio de década), con la inolvidable pareja de colegas formada por Kevin Bacon y Fred Ward al frente del reparto.",
        "screenings": [
            {
                "cinema": "mk2 Cine Paz",
                "date": "2027-01-30",
                "time": "22:00",
                "version": "La proyección se acompañará del cortometraje “Cara de Cona” (2026), presentado por el director Guillermo de Oliveira"
            }
        ]
    },
    {
        "id": "dark-water-2002",
        "title": "Dark Water",
        "originalTitle": "Honogurai mizu no soko kara",
        "poster": "images/dark-water-2002.jpg",
        "director": "Hideo Nakata",
        "cast": [
            "Hitomi Kuroki",
            "Mirei Oguchi",
            "Fumiyo Kohinata",
            "Rio Kanno"
        ],
        "year": 2002,
        "duration": 102,
        "country": "Japón",
        "genres": [
            "Terror",
            "Drama",
            "Misterio"
        ],
        "synopsis": "Yoshimi Matsubara, una mujer recién divorciada, lucha para obtener la custodia legal de su hija de cinco años. Su exmarido no está dispuesto a facilitarle las cosas y saca a relucir su pasado de alucinaciones y tratamiento psiquiátrico. Madre e hija se mudan juntas a un pequeño apartamento, oscuro, triste y mohoso.\n\nLa pequeña Ikuko comienza a ir a su nueva escuela y Yoshimi ha encontrado un nuevo trabajo. Pero la persistente presencia de agua sucia en el nuevo edificio parece el heraldo de los peores presagios. Agua sucia en el ascensor, en el techo del apartamento, bajo la puerta de uno de los pisos.... Además de la misteriosa presencia de una mochila roja que había pertenecido a una niña que desapareció dos años antes.\n\nAunque Yoshimi lucha desesperadamente para encontrar en su interior fuerzas pensando en Ikuko, su terror va en aumento a medida que se acerca al descubrimiento de la conexión entre todos estos sucesos; y no está nada preparada para la verdad que le depara el futuro.",
        "screenings": [
            {
                "cinema": "mk2 Cine Paz",
                "date": "2027-02-27",
                "time": "22:00",
                "version": "La proyección se acompañará del cortometraje “Tinieblas” (2025), presentado por el co-director (junto a Carlos Moriana) Raúl Cerezo"
            }
        ]
    },
    {
        "id": "el-quinto-elemento-1997",
        "title": "El quinto elemento",
        "originalTitle": "Le Cinquième Élément",
        "poster": "images/el-quinto-elemento-1997.jpg",
        "director": "Luc Besson",
        "cast": [
            "Bruce Willis",
            "Milla Jovovich",
            "Gary Oldman",
            "Ian Holm"
        ],
        "year": 1997,
        "duration": 104,
        "country": "Francia",
        "genres": [
            "Ciencia ficción",
            "Acción",
            "Aventuras"
        ],
        "synopsis": "Cada cinco años se abre una puerta entre dos dimensiones. En una dimensión existe el universo y la vida; en la otra, un elemento antagónico, una energía de oscuridad y destrucción. Cada cinco años el universo busca un héroe capaz de enfrentarse a este mal.\n\nEn el siglo XXIII, un ex-soldado reconvertido en taxista en Nueva York, Korben Dallas, se ve envuelto sin pretenderlo en una peligrosa misión cuando una misteriosa mujer cae literalmente en su taxi, convirtiéndose en la clave para salvar a la humanidad.",
        "screenings": [
            {
                "cinema": "mk2 Cine Paz",
                "date": "2027-03-13",
                "time": "22:00",
                "version": "La proyección se acompañará del cortometraje “Nas ondas do tempo” (Adrián Porima, 2025), en colaboración con Curtas Festival do Imaxinario"
            }
        ]
    },
    {
        "id": "edjop-2026",
        "title": "Edjop",
        "originalTitle": "Edjop",
        "poster": "images/edjop-2026.jpg",
        "director": "Katski Flores",
        "cast": [
            "Elijah Canlas",
            "Jodi Sta. Maria",
            "Kakie Pangilinan",
            "Cedrick Juan",
            "Menchu Lauchengco-Yulo"
        ],
        "year": 2026,
        "duration": 122,
        "country": "Filipinas",
        "genres": [
            "Drama",
            "Biográfico",
            "Político"
        ],
        "synopsis": "Basada en la vida de Edgar Jopson, un joven procedente de una familia acomodada educado en el Ateneo que abandonó su vida de privilegios para convertirse en un activista clandestino del Partido Comunista de Filipinas, enfrentándose al régimen del presidente Ferdinand Marcos. La película entrelaza su desarrollo político y su vertiente más humana y familiar.",
        "screenings": [
            {
                "cinema": "mk2 Cine Paz",
                "date": "2026-12-12",
                "time": "12:00"
            }
        ]
    },
    {
        "id": "performing-kaorus-funeral-2024",
        "title": "Performing Kaoru's Funeral",
        "originalTitle": "Kaoru no soshiki",
        "poster": "images/performing-kaorus-funeral-2024.jpg",
        "director": "Noriko Yuasa",
        "cast": [
            "Koji Seki",
            "Kano Ichiki",
            "Chise Niitsu",
            "Asuka Kurosawa",
            "Daijiro Harada"
        ],
        "year": 2024,
        "duration": 100,
        "country": "Japón",
        "genres": [
            "Drama",
            "Comedia negra"
        ],
        "synopsis": "Cuando una guionista llamada Kaoru fallece de forma repentina, deja tras de sí una compleja red de relaciones que se ven abocadas a reunirse para el último acto de su vida: la celebración de su funeral. Su exmarido Jun, un actor fracasado que malvive en Tokio trabajando como conductor, debe hacerse cargo de la ceremonia en un pequeño pueblo de Okayama. Allí confluyen personajes excéntricos, personal de televisión y la propia hija de Kaoru, desencadenando una mezcla de comedia negra, reproches y afectos donde parece que la propia Kaoru hubiera guionizado el evento.",
        "screenings": [
            {
                "cinema": "mk2 Cine Paz",
                "date": "2027-01-16",
                "time": "12:00"
            }
        ]
    },
    {
        "id": "dune-1984",
        "title": "Dune",
        "originalTitle": "Dune",
        "poster": "images/dune-1984.jpg",
        "director": "David Lynch",
        "cast": [
            "Kyle MacLachlan",
            "Francesca Annis",
            "Jürgen Prochnow",
            "Patrick Stewart",
            "Kenneth McMillan",
            "Sting",
            "Max von Sydow",
            "Sean Young",
            "Virginia Madsen",
            "Brad Dourif"
        ],
        "year": 1984,
        "duration": 145,
        "country": "EE. UU.",
        "genres": [
            "Ciencia ficción",
            "Acción",
            "Aventuras",
            "Fantasía"
        ],
        "synopsis": "Por orden imperial, la familia Atreides debe hacerse cargo de la explotación del desértico planeta Arrakis, también llamado \"Dune\". Es el único planeta donde se encuentra la especia, una potente droga que es indispensable para los vuelos espaciales. Antes el planeta había sido gobernado por los Harkonen, cuyo despotismo había dejado una huella indeleble en la población. Cuando, con el beneplácito del emperador, los Harkonen atacan el planeta para recuperar el poder perdido, Paul, el hijo del duque Leto Atreides, tiene que huir al desierto. Allí, además de afrontar múltiples peligros, se le presenta una oportunidad de derrocar a los Harkonen.",
        "screenings": [
            {
                "cinema": "Artistic Metropol",
                "date": "2026-12-15",
                "time": "21:30"
            }
        ]
    },
    {
        "id": "erase-una-vez-el-diablo-1985",
        "title": "Érase una vez el diablo",
        "originalTitle": "Il était une fois le diable (Devil Story)",
        "poster": "images/erase-una-vez-el-diablo-1985.jpg",
        "director": "Bernard Launois",
        "cast": [
            "Véronique Renaud",
            "Marcel Portier",
            "Catherine Day"
        ],
        "year": 1985,
        "duration": 72,
        "country": "Francia",
        "genres": [
            "Terror",
            "Sobrenatural"
        ],
        "synopsis": "Un hombre con la cara desfigurada y vistiendo un uniforme nazi se dedica a asesinar impunemente a todo el que se cruza en su camino. Tras ello, un hombre y una mujer llegan a una posada donde les cuentan la historia de un navío inglés que naufragó en una noche parecida a la que están viviendo.",
        "screenings": []
    },
    {
        "id": "blood-tracks-1985",
        "title": "Blood Tracks",
        "originalTitle": "Blood Tracks",
        "poster": "images/blood-tracks-1985.jpg",
        "director": "Mats Helge Olsson, Derek Ford",
        "cast": [
            "Jeff Harding",
            "Michael Fitzpatrick",
            "Naomi Kaneda",
            "Brad Powell",
            "Peter Merrill",
            "Harriet Robinson"
        ],
        "year": 1985,
        "duration": 81,
        "country": "Reino Unido",
        "genres": [
            "Terror",
            "Thriller"
        ],
        "synopsis": "Un productor de vídeos musicales decide rodar en las montañas del Colorado su nuevo videoclip. Allí vive una extraña mujer con su hijo, que años atrás asesinó a su marido tras maltratarla este y violarla repetidamente. Cuando la mujer y el hijo observan a los recién llegados, se sentirán invadidos y no dudarán en atacarlos, creando una situación de terror en medio de las desérticas montañas donde se halla todo el equipo de grabación.",
        "screenings": []
    },
    {
        "id": "el-atico-1986",
        "title": "El ático",
        "originalTitle": "Crawlspace",
        "poster": "images/el-atico-1986.jpg",
        "director": "David Schmoeller",
        "cast": [
            "Klaus Kinski",
            "Talia Balsam",
            "Barbara Whinnery",
            "Carole Francis",
            "Tane McClure"
        ],
        "year": 1986,
        "duration": 80,
        "country": "EE. UU.",
        "genres": [
            "Terror"
        ],
        "synopsis": "Karl es un escrupuloso propietario que cuida a sus jóvenes y atractivas inquilinas: Jessica, una ascendente estrella de la televisión; Harriet, una sensual y dinámica secretaria, y Sophie, una pianista de talento que disfruta de desenfrenadas fantasías sexuales con su novio... Todas ellas viven en los bien cuidados apartamentos de Karl. La única molestia es el \"tap tap tap\" de un ruido que se oye por las noches y que parece venir del ático que está encima de las habitaciones. Karl les ha dicho que son ratas, pero en realidad es él quien las está espiando. Una tras otra, las jóvenes serán sus víctimas.",
        "screenings": []
    },
    {
        "id": "llevate-mis-amores-2014",
        "title": "Llévate mis amores",
        "originalTitle": "Llévate mis amores",
        "poster": "images/llevate-mis-amores-2014.jpg",
        "director": "Arturo González Villaseñor",
        "cast": [
            "Karla María Aguilar Romero",
            "Bernarda Romero Vásquez",
            "Daniela Romero Huerta",
            "Guadalupe González Herrera",
            "Leonila Vásquez Alvizar",
            "Lorena Aguilar Hernández",
            "María Antonia Romero Vásquez"
        ],
        "year": 2014,
        "duration": 90,
        "country": "México",
        "genres": [
            "Documental",
            "Inmigración"
        ],
        "synopsis": "Un acercamiento íntimo a Las Patronas, un grupo de mujeres mexicanas que desde 1995 prepara comida todos los días y la lanzan a los migrantes que viajan sobre el tren de carga La Bestia, que viaja rumbo a Estados Unidos. Un diario personal que traza la frontera entre la vida que toca vivir y la vida que se elige; un valiente y deslumbrante ejemplo de amor y solidaridad que contrasta con la violencia que viven las personas que viajan sobre el tren.",
        "screenings": []
    },
    {
        "id": "du-fioul-dans-les-arteres-2026",
        "title": "Du fioul dans les artères",
        "originalTitle": "Du fioul dans les artères",
        "poster": "images/du-fioul-dans-les-arteres-2026.jpg",
        "director": "Pierre Le Gall",
        "cast": [
            "Alexis Manenti",
            "Julian Swiezewski",
            "Mohamed Makhtoumi",
            "Oudesh Rughooputh",
            "Françoise Félicité"
        ],
        "year": 2026,
        "duration": 90,
        "country": "Francia",
        "genres": [
            "Drama",
            "Romance",
            "LGBTQ+"
        ],
        "synopsis": "Étienne es camionero. Aferrado a la carretera, reduce su vida afectiva a encuentros anónimos y efímeros en aparcamientos. Cuando se cruza con Bartosz, un camionero polaco, su soledad se ve sacudida. Su amor clandestino convierte la cabina de su camión en un refugio de ternura. Presentada en Cannes, donde ganó la Queer Palm Revelación.",
        "screenings": []
    },
    {
        "id": "sauna-2023",
        "title": "Sauna",
        "originalTitle": "Savvusanna sõsarad",
        "poster": "images/sauna-2023.jpg",
        "director": "Anna Hints",
        "cast": [
            "Kadi Kivilo",
            "Maria Meresaar",
            "Elsa Saks",
            "Marianne Liiv",
            "Eva Kübar",
            "Liis Kuresoo",
            "Eda Veeroja",
            "Maria Aasa"
        ],
        "year": 2023,
        "duration": 89,
        "country": "Estonia, Francia, Islandia",
        "genres": [
            "Documental",
            "Amistad",
            "Feminismo"
        ],
        "synopsis": "En la oscuridad de una sauna finlandesa, las mujeres comparten sus secretos y experiencias más íntimas, lavando la vergüenza retenida en sus cuerpos y recuperando su fuerza a través de un sentimiento de unión.",
        "screenings": []
    },
    {
        "id": "the-ambassador-to-bern-2014",
        "title": "The Ambassador to Bern",
        "originalTitle": "A berni követ",
        "poster": "images/the-ambassador-to-bern-2014.jpg",
        "director": "Attila Szász",
        "cast": [
            "János Kulka",
            "József Kádas",
            "Tamás Szabó Kimmel"
        ],
        "year": 2014,
        "duration": 75,
        "country": "Hungría",
        "genres": [
            "Drama"
        ],
        "synopsis": "Un relato ficticio del ataque de 1958 contra la embajada húngara en Berna. Basada en una historia real sobre las secuelas de la revolución húngara de 1956.",
        "screenings": []
    },
    {
        "id": "fatherland-2026",
        "title": "Fatherland",
        "originalTitle": "Fatherland",
        "poster": "images/fatherland-2026.jpg",
        "director": "Pawel Pawlikowski",
        "cast": [
            "Sandra Hüller",
            "Hanns Zischler",
            "August Diehl",
            "Devid Striesow"
        ],
        "year": 2026,
        "duration": 82,
        "country": "Polonia",
        "genres": [
            "Drama",
            "Biográfico",
            "Guerra Fría"
        ],
        "synopsis": "La relación entre el escritor ganador del Premio Nobel Thomas Mann y su hija Erika, actriz, escritora y piloto de carreras. En el apogeo de la Guerra Fría, y tras regresar a casa tras dieciséis años de exilio en Estados Unidos, Mann y su hija emprenden un desafiante y emotivo viaje por carretera atravesando una patria tan dividida como su propia familia.",
        "screenings": []
    },
    {
        "id": "recuerdo-tu-nombre-2025",
        "title": "Recuerdo tu nombre",
        "originalTitle": "Recuerdo tu nombre",
        "poster": "images/recuerdo-tu-nombre-2025.jpg",
        "director": "Silvia Venegas Venegas",
        "cast": [],
        "year": 2025,
        "duration": 80,
        "country": "España",
        "genres": [
            "Documental",
            "Guerra Civil Española",
            "Feminismo"
        ],
        "synopsis": "La arqueóloga Laura Muñoz lucha contra el tiempo y el olvido para descubrir la verdad oculta en las fosas comunes de la Guerra Civil española. Sus manos descubren las historias de mujeres asesinadas y desaparecidas por ser libres, por ser valientes y por ser mujeres. Una investigación que revela cómo el cuerpo femenino ha sido históricamente un campo de batalla y cómo el silencio aún pesa sobre esa violencia en las guerras del presente.",
        "screenings": []
    },
    {
        "id": "el-dia-mas-corto-2026",
        "title": "Sesión de cortometrajes: El día más corto 2026",
        "originalTitle": "Sesión de cortometrajes: El día más corto 2026",
        "poster": "images/el-dia-mas-corto-2026.jpg",
        "director": "César F. Calvillo, Guillermo Polo, J. Cánovas, Polo Menárguez, Rubén Guindo, Teresa Bellón",
        "cast": [],
        "year": 2025,
        "duration": 86,
        "country": "España",
        "genres": [
            "Cortometraje"
        ],
        "synopsis": "Los Cines Embajadores se suman al apoyo del cine español y al impulso del ámbito del cortometraje con una sesión especial dentro de la iniciativa El día más corto [ED+C] para celebrar el solsticio de invierno, presentada por José Luis Palacios y Beatriz Martínez.\n\nLa sesión consta de cinco obras:\n- 21 de octubre, de J. Cánovas (19 min.)\n- Videoclub 2001, de Guillermo Polo (16 min.)\n- Montecarlo 67, de Rubén Guindo (19 min.)\n- Una vocal, de Polo Menárguez (14 min.)\n- In Memoriam, de Teresa Bellón y César F. Calvillo (17 min.)",
        "screenings": [
            {
                "cinema": "Cines Embajadores",
                "date": "2026-12-22",
                "time": "20:15",
                "version": "Presentación y coloquio con directores/equipos - Embajadores Río "
            }
        ]
    },
    {
        "id": "por-que-no-escribo-nada-2026",
        "title": "Por qué no escribo nada",
        "originalTitle": "Por qué no escribo nada",
        "poster": "images/por-que-no-escribo-nada-2026.jpg",
        "director": "Isabel Fernández",
        "cast": [
            "Mónica López"
        ],
        "year": 2026,
        "duration": 103,
        "country": "España",
        "genres": [
            "Documental"
        ],
        "synopsis": "Tras escribir 'Nada' con solo 23 años, la carrera de Carmen Laforet parecía prometer una larga trayectoria de éxitos. Sin embargo, esa no acabó siendo la realidad. Su posterior bibliografía, escasa y discreta, se achaca a la poca producción literaria, pero nada más lejos de la realidad. Fueron sus ideas liberales y rebeldes las que fueron acalladas por apartarse del guion establecido.",
        "screenings": []
    },
    {
        "id": "cartas-de-estado-2026",
        "title": "Cartas de Estado",
        "originalTitle": "Yellow Letters",
        "poster": "images/cartas-de-estado-2026.jpg",
        "director": "Ilker Çatak",
        "cast": [
            "Özgü Namal",
            "Tansu Biçer",
            "Yusuf Akgün",
            "Emre Bakar",
            "Ipek Bilgin",
            "Leyla Smyrna Cabas",
            "Kerem Can",
            "Mustafa Cicek"
        ],
        "year": 2026,
        "duration": 127,
        "country": "Alemania, Turquía, Francia",
        "genres": [
            "Drama"
        ],
        "synopsis": "Una pareja de artistas se convierte en objetivo del Estado turco cuando una de sus obras desata la persecución de las autoridades. Obligados a abandonar su vida y empezar de nuevo, tendrán que enfrentarse a una presión cada vez mayor que pondrá a prueba sus convicciones, su relación y el futuro de su familia.",
        "screenings": []
    },
    {
        "id": "canaletto-y-el-arte-de-venecia-2017",
        "title": "Canaletto y el arte de Venecia",
        "originalTitle": "Canaletto & the Art of Venice",
        "poster": "images/canaletto-y-el-arte-de-venecia-2017.jpg",
        "director": "David Bickerstaff",
        "cast": [],
        "year": 2017,
        "duration": 87,
        "country": "Reino Unido",
        "genres": [
            "Documental"
        ],
        "synopsis": "Documental centrado en la vida y obra del pintor Giovanni Antonio Canal, popularmente conocido como Canaletto, y en la exposición temporal que ha ido recorriendo varias ciudades en todo el mundo. Con acceso exclusivo a la tan esperada exposición en Queen's Gallery, la película abre las puertas del Palacio de Buckingham en Londres y guía a los espectadores a través de las plazas y canales de Venecia que Canaletto inmortalizó a través de su arte.",
        "screenings": []
    },
    {
        "id": "amy-la-chica-detras-del-nombre-2015",
        "title": "Amy. La chica detrás del nombre",
        "originalTitle": "Amy",
        "poster": "images/amy-la-chica-detras-del-nombre-2015.jpg",
        "director": "Asif Kapadia",
        "cast": [
            "Amy Winehouse",
            "Mitch Winehouse",
            "Salaam Remi",
            "Mos Def",
            "Tony Bennett",
            "Mark Ronson"
        ],
        "year": 2015,
        "duration": 128,
        "country": "Reino Unido",
        "genres": [
            "Documental",
            "Biográfico",
            "Música"
        ],
        "synopsis": "Documental sobre la famosa cantante británica Amy Winehouse, que cuenta con imágenes inéditas de archivo y entrevistas con la malograda estrella, que murió en julio del 2011 a los 27 años de edad por parada cardíaca consecuencia de sus excesos con las drogas y el alcohol, adicciones agravadas por su bulimia.\n\nAmy Winehouse, ganadora de 6 Premios Grammys, se vio desde muy joven afectada por el divorcio de sus padres. Tenía un talento natural para el jazz y el soul y una voz prodigiosa que pronto la hizo una estrella mundial a pesar de lanzar sólo dos discos, pero la fama, la prensa sensacionalista, los intereses de la industria -y de su entorno- y su turbulento amor con el que fue su pareja Blake Fielder-Civil la condujeron finalmente a su trágico destino en su piso de Camden, Londres.",
        "screenings": [
            {
                "cinema": "Cines Verdi",
                "date": "2026-12-18",
                "time": "22:30"
            }
        ]
    },
    {
        "id": "mrgente-1-2025-2026",
        "title": "MRGente 1",
        "originalTitle": "MRGente 1",
        "poster": "images/mrgente-1-2025-2026.jpg",
        "director": "Leonor Cervantes Vargas, Sis Gürdal, Virginia Rita Luengo, Jorge García",
        "cast": [],
        "year": "2025-2026",
        "duration": 60,
        "country": "España",
        "genres": [
            "Cortometraje"
        ],
        "synopsis": "Sesión de cortometrajes compuesta por cuatro obras:\n\n- Cuento de feria (Leonor Cervantes Vargas, 2026, 17’): Fali es el último feriante de su familia. Su hija Elena, embarazada, no continuará con este oficio que ha pasado de generación en generación. Cuando nazca su hijo José, crecerá lejos de la feria, pero no de su legado. Una historia sobre el oficio, la familia y la identidad.\n\n- Porkatal (Sis Gürdal, 2026, 16’): El día de su sexto cumpleaños, Engin es separado de su madre, con quien ha vivido en prisión desde su nacimiento. Acogido por sus abuelos, intenta adaptarse a la vida en su pueblo, mientras elabora un plan para reunirse con ella.\n\n- Por fortuna o por desgracia, tú nunca morirás (Virginia Rita Luengo, 2025, 11’): Como si de un lejano recuerdo se tratara, Marta y Claudia, dos hermanas pequeñas, pasan una mañana en el río. Mientras juegan, se embarcan en una aventura que ellas mismas inventan, creando una historia sobre un bosque encantado, castillos y caballeros de otra época; en la que la historia de un país se entrelaza con sus propias vivencias.\n\n- El banderillero (Jorge García, 2026, 17’): Marcelo, un banderillero veterano, se empecina en seguir ejerciendo su profesión en Barcelona mientras su mujer busca un trabajo decente para él. Con lo que gana vistiéndose de luces por dinero en el centro de la ciudad, espera impaciente la llamada de un empresario taurino que le prometió una última oportunidad fuera de Cataluña. Cuando un hombre se acerca a él en la calle para ofrecerle actuar en su Karaoke, Marcelo deberá elegir entre el improbable regreso a los ruedos o sentar la cabeza de una vez.",
        "screenings": []
    },
    {
        "id": "providence-and-the-guitar-2026",
        "title": "Providence and the Guitar",
        "originalTitle": "A Providência e a Guitarra",
        "poster": "images/providence-and-the-guitar-2026.jpg",
        "director": "João Nicolau",
        "cast": [
            "Pedro Inês",
            "Clara Riedenstein",
            "Salvador Sobral",
            "Isac Graça",
            "Jenna Thiam",
            "Américo Silva",
            "Beatriz Brás",
            "Leonardo Garibaldi",
            "João Pereira",
            "José Raposo",
            "Miguel Lobo Antunes"
        ],
        "year": 2026,
        "duration": 125,
        "country": "Portugal",
        "genres": [
            "Comedia",
            "Fantasía",
            "Música"
        ],
        "synopsis": "En un pasado lejano, Léon y Elvira Berthelini, dos artistas ambulantes, se ganan la vida yendo de pueblo en pueblo hasta que una insólita maldición los embarca en una serie de viajes absurdos al siglo XXI, donde están en juego el futuro de la seguridad social y el de una banda de rock. João Nicolau vuelve con esta personal adaptación de un relato de Robert Louis Stevenson. Un himno vitalista que enlaza pasado y presente y celebra la creatividad, la resistencia del arte independiente, la libertad de expresión y la infalibilidad de la imaginación.",
        "screenings": []
    },
    {
        "id": "mrgente-2-2026",
        "title": "MRGente 2",
        "originalTitle": "MRGente 2",
        "poster": "images/mrgente-2-2026.jpg",
        "director": "Anna Saura, Jaime Aurata, Chloe Cazorla, Laura Raniela, Lucas Lagrange, Emilio Hupe, Leonor Segovia",
        "cast": [],
        "year": 2026,
        "duration": 59,
        "country": "España",
        "genres": [
            "Cortometraje"
        ],
        "synopsis": "Sesión de cortometrajes compuesta por cuatro obras:\n\n- Sophia (Anna Saura, 2026, 9’): Sophia es una adolescente cuya adicción a las pantallas y las redes sociales hacen que pierda la noción de la realidad. Presentada en el Festival de Málaga y en Punto de Vista Navarra.\n\n- Calandra (Jaime Aurata, Chloe Cazorla, Laura Raniela, Lucas Lagrange, 2026, 23’): Nieves es una mujer con discapacidad psíquica que trabaja en una lavandería industrial a las afueras de Madrid. Vive en un piso de barrio con su hermana desde que su madre falleció. Hace años fue sometida a una cirugía de ligadura de trompas. Desde entonces, su único deseo es tener un conejo. Presentada en el Festival dei Popoli.\n\n- Linda y Bobby en un pozo (Emilio Hupe, WIP, 9’): En las montañas de un pequeño pueblo de Murcia, Francisca, una madre que nunca conoció a la suya, decide ir, junto a su marido e hijo, a buscar a la madre que nunca conoció en unos pozos, que según cuentan los vecinos, habitan almas olvidadas.\n\n- Chica busca piso (Leonor Segovia, 2026, 17’): María sobrevive a la experiencia de buscar piso en una gran ciudad y de ganarse la vida en un trabajo desmotivante y aburrido. Durante sus peripecias, llenas de absurdas desgracias, María va descubriendo su verdadera naturaleza, al mismo tiempo que unos extraños asesinatos se despliegan por la ciudad.",
        "screenings": []
    },
    {
        "id": "a-day-in-the-life-of-jo-chapter-phaedra-normal-planet-2026",
        "title": "A Day in the Life of Jo: Chapter Phaedra + Normal Planet",
        "originalTitle": "A Day in the Life of Jo: Chapter Phaedra + Normal Planet",
        "poster": "images/a-day-in-the-life-of-jo-chapter-phaedra-normal-planet-2026.jpg",
        "director": "Jacqueline Lentzou, Ekiem Barbier, Guilhem Causse, Quentin L'helgoualc'h",
        "cast": [],
        "year": 2026,
        "duration": 118,
        "country": "Grecia, Alemania, Francia",
        "genres": [
            "Drama",
            "Documental",
            "Cortometraje"
        ],
        "synopsis": "Sesión doble compuesta por dos obras:\n\n- A Day in the Life of Jo: Chapter Phaedra (Jacqueline Lentzou, Grecia-Alemania-Francia, 2026, 88'): Jo es indómita y melancólica, tiene quince años y vive en Atenas. En el transcurso de una sola jornada, lo que empieza como un coming of age entre primeros amores, disputas familiares y una amistad llamada a cambiar el curso de los acontecimientos se adentra en un territorio en el que la vigilia y el sueño empiezan a confundirse. A través de la mirada de Jo, lo cotidiano se vuelve extraño. En los detalles que ella apenas advierte, intuimos que ese día es distinto de todos los demás.\n\n- Normal Planet (Ekiem Barbier, Guilhem Causse, Quentin L'helgoualc'h, Francia, 2026, 30'): Perdidos en medio de un internet universal, los visitantes deambulan por un museo virtual convertidos en extravagantes avatares. En este documental futurista con tintes psicodélicos, los cineastas se sirven de la mirada desconcertada de un pez que ha llegado allí por casualidad mientras navegaba por internet para adentrarse en el imaginario de los visitantes y descubrir su relación íntima con el arte y el espacio museístico.",
        "screenings": []
    },
    {
        "id": "todo-es-carcel-2026",
        "title": "Todo es cárcel",
        "originalTitle": "Todo es cárcel",
        "poster": "images/todo-es-carcel-2026.jpg",
        "director": "Eloy Enciso",
        "cast": [
            "Elsa Pereira",
            "Pilar Castañal Castiñeira",
            "Jesús López Paz",
            "Rafael De la Fuente Morado",
            "Neves Seara Palacio",
            "Jorge Moreno",
            "Marta Díaz",
            "Eloy Enciso"
        ],
        "year": 2026,
        "duration": 109,
        "country": "España",
        "genres": [
            "Drama",
            "Documental",
            "Franquismo"
        ],
        "synopsis": "El viaje de Elsa, una fotógrafa que recorre el país para un proyecto sobre los campos de concentración franquistas, hace emerger una cartografía de los vencidos, y con ella la historia de Carmen y Ángel, dos amantes separados por la guerra. La noticia del fallecimiento de un familiar obliga a Elsa a interrumpir su trabajo, retomar el contacto con su familia y asumir una herencia pendiente. Gran Premio de la competición internacional de FIDMarseille, la película combina ficción y documental para indagar en las heridas aún abiertas de un país.",
        "screenings": []
    },
    {
        "id": "mrgente-3-2025-2026",
        "title": "MRGente 3",
        "originalTitle": "MRGente 3",
        "poster": "images/mrgente-3-2025-2026.jpg",
        "director": "Maureen Muse, Laura Raniela, María Añón, Petra Montoro Portales",
        "cast": [],
        "year": "2025-2026",
        "duration": 50,
        "country": "España",
        "genres": [
            "Cortometraje"
        ],
        "synopsis": "Sesión de cortometrajes compuesta por cuatro obras:\n\n- La historia de un ballet (Maureen Muse, 2025, 9’): Documental inspirado en Historia de un ballet (1962), dirigido por José Massip. Grabaciones sonoras de Historia de un ballet (1962), utilizadas con autorización del Instituto Cubano del Arte e Industria Cinematográficos (ICAIC).\n\n- A Yellow Swing With a Girl Taking a Full Turn (Laura Raniela, 2026, 13’): Nunca sabes lo que le puede pasar a una chica de noche, en las calles, por los parques y en la zona de los columpios; la petite mort.\n\n- Un perro ladra detrás del depósito (María Añón, 2026, 26’): La huerta valenciana se ha convertido en tierra de fantasmas y ‘els llauradors’ que antes labraban sus tierras han desaparecido. Los misterios de un espacio anclado en el tiempo comenzarán a hacerse visibles. ¿Qué habita este distópico paisaje vacío? Presentada en el Festival de Málaga y en el D’A de Barcelona.\n\n- i Løv€ y•U (Petra Montoro Portales, 2026, 2’): Parte del estudio \"Animals in motion\", realizado por Eadweard Muybridge entre 1872 y 1885. La imagen se recompone íntegramente mediante la repetición del conjunto de caracteres «i LØV€€€ y•U» en formato ASCII, con el objetivo de proponer la mirada humana como una construcción categórica de signos a descomponer.",
        "screenings": []
    },
    {
        "id": "como-todo-mortal-2026",
        "title": "Como todo mortal",
        "originalTitle": "Como todo mortal",
        "poster": "images/como-todo-mortal-2026.jpg",
        "director": "María Molina Peiró",
        "cast": [
            "Noel Prada Simarro",
            "Fernando Durán García",
            "Josefa Delgado Sequera",
            "María Delgado Sequera",
            "Ricardo Amils",
            "Guillermo Mateos Budiño"
        ],
        "year": 2026,
        "duration": 93,
        "country": "España, Países Bajos",
        "genres": [
            "Documental",
            "Ciencia ficción",
            "Inteligencia artificial"
        ],
        "synopsis": "En un planeta lejano, un robot explora el paisaje en busca de minerales y señales de vida. A años luz, en una de las minas más antiguas del mundo, sus habitantes viven rodeados de pueblos sepultados bajo toneladas de residuos minerales, mientras unos astrobiólogos investigan una biosfera oculta que plantea una inquietante hipótesis evolutiva. Entretejiendo documental, flamenco y ciencia ficción, Como todo mortal excava los estratos sociales, históricos y especulativos de un paisaje entre la exploración y la explotación, entre Andalucía y Marte.",
        "screenings": []
    },
    {
        "id": "el-hombre-mas-solitario-de-la-ciudad-the-blessing-2026",
        "title": "El hombre más solitario de la ciudad + The Blessing",
        "originalTitle": "El hombre más solitario de la ciudad + The Blessing",
        "poster": "images/el-hombre-mas-solitario-de-la-ciudad-the-blessing-2026.jpg",
        "director": "Tizza Covi, Rainer Frimmel, Caroline Poggi, Jonathan Vinel",
        "cast": [],
        "year": 2026,
        "duration": 110,
        "country": "Austria, Francia, Suiza",
        "genres": [
            "Drama",
            "Comedia",
            "Cortometraje"
        ],
        "synopsis": "Sesión doble compuesta por dos obras:\n\n- The Blessing (Caroline Poggi, Jonathan Vinel, Francia-Suiza, 2026, 24’): Varias personas se han encerrado dentro de un bar fuera del horario habitual, convirtiendo ese espacio provisional en refugio colectivo. El dueño está en la cocina horneando pasteles. La música no debe dejar de sonar en ningún momento; de lo contrario, podría ocurrir algo terrible. Una aproximación a la melancolía y la fragilidad de una generación que, mientras el mundo exterior se desmorona, encuentra en la música y la ternura compartida una forma de resistir.\n\n- El hombre más solitario de la ciudad (The Loneliest Man in Town) (Tizza Covi, Rainer Frimmel, Austria, 2026, 86'): Al Cook vive rodeado de recuerdos. Su apartamento está abarrotado de libros, cintas de vídeo y discos de vinilo: restos de una vida que vivió plenamente. Aquí, el tiempo parece detenerse mientras, más allá de estas cuatro paredes, el mundo sigue adelante. Cuando una despiadada inmobiliaria decide demoler su casa, le arrebatan su refugio. Mientras Al debe desprenderse de sus tesoros uno a uno, se hace una dolorosa pregunta: ¿Cómo seguir adelante cuando los recuerdos son todo lo que te queda? Ante la pérdida total, elige un nuevo comienzo radical. Una comedia melancólica, con un humor seco que evoca al cine de Kaurismäki.",
        "screenings": []
    },
    {
        "id": "las-islas-afortunadas-cronica-del-cansancio-2026",
        "title": "Las islas afortunadas + Crónica del cansancio",
        "originalTitle": "Las islas afortunadas + Crónica del cansancio",
        "poster": "images/las-islas-afortunadas-cronica-del-cansancio-2026.jpg",
        "director": "Helena Girón, Samuel M. Delgado, Natalia Marín",
        "cast": [],
        "year": 2026,
        "duration": 101,
        "country": "España, Grecia",
        "genres": [
            "Drama",
            "Documental",
            "Cortometraje"
        ],
        "synopsis": "Sesión doble compuesta por dos obras:\n\n- Crónica del cansancio (Natalia Marín, España, 2026, 21'): Crónica del cansancio recorre la historia del acceso a la vivienda, el control de la población y el endeudamiento de la clase trabajadora proponiendo un viaje que atraviesa diferentes generaciones hasta llegar hasta nuestro presente.\n\n- Las islas afortunadas (Helena Girón, Samuel M. Delgado, España-Grecia, 2026, 80'): En las áridas Islas Canarias del siglo XV, Fátima sirve al marqués que controla la única fuente de agua potable de La Graciosa. Pero cuando el pozo se seca y el pueblo comienza a rebelarse, debe emprender un viaje en busca de la supervivencia colectiva. Una fábula sobre el pasado colonial de Canarias en la que la lucha por vivir alimenta el deseo de libertad.",
        "screenings": []
    },
    {
        "id": "diario-de-una-camarera-2026",
        "title": "Diario de una camarera",
        "originalTitle": "Le Journal d'une femme de chambre",
        "poster": "images/diario-de-una-camarera-2026.jpg",
        "director": "Radu Jude",
        "cast": [
            "Ana Dumitrascu",
            "Vincent Macaigne",
            "Mélanie Thierry",
            "Amélie Prevot",
            "Marie Rivière",
            "Louve Proust",
            "Arnaud Baudoin",
            "Ilinca Manolache",
            "Liliana Ghita",
            "Sofia Dragoman",
            "Louen Bouteiller"
        ],
        "year": 2026,
        "duration": 94,
        "country": "Rumanía, Francia",
        "genres": [
            "Drama",
            "Teatro",
            "Inmigración",
            "Drama social"
        ],
        "synopsis": "Radu Jude realiza una versión libre, mordaz y clarividente del clásico de Octave Mirbeau, también filmado por Jean Renoir y Luis Buñuel. Un retrato de los días previos a Navidad de una empleada doméstica rumana apasionada por el teatro al servicio de una pareja acomodada de Burdeos interpretada por Mélanie Thierry y Vincent Macaigne. Estrenada en Cannes, la última película del provocador cineasta rumano es una sátira social mordaz sobre las contradicciones de una Europa que se proclama igualitaria.",
        "screenings": []
    },
    {
        "id": "adios-rios-2026",
        "title": "Adiós, ríos",
        "originalTitle": "Adiós, ríos",
        "poster": "images/adios-rios-2026.jpg",
        "director": "Sebastián Uría",
        "cast": [
            "Amador Arias",
            "Ignacio González",
            "Maria de la Fe Pérez",
            "Felicitas Herbón",
            "Jesús Fernández Veiguiña",
            "Johannis Hogenkamp",
            "Andrés Mahía"
        ],
        "year": 2026,
        "duration": 80,
        "country": "España",
        "genres": [
            "Drama",
            "Vida rural"
        ],
        "synopsis": "Los habitantes de una aldea de montaña resisten a la despoblación y el aislamiento. Eladio, el guarda forestal de la comarca, va en busca de una osa que deambula por el valle. Cuando Xacobo, un anciano de la aldea, se pierde en el monte, los acontecimientos se suceden de forma inesperada mientras se traman historias de cuidado, pérdida y resistencia. Con fotografía de Ion de Sosa, el debut de Sebastián Uría reúne memoria y paisaje en una película de aliento poético donde la naturaleza sigue su curso, sin que la nostalgia lo ocupe todo.",
        "screenings": []
    },
    {
        "id": "the-dreamed-adventure-2026",
        "title": "The Dreamed Adventure",
        "originalTitle": "Das geträumte Abenteuer",
        "poster": "images/the-dreamed-adventure-2026.jpg",
        "director": "Valeska Grisebach",
        "cast": [
            "Yana Radeva",
            "Syuleyman Alilov Letifov",
            "Stoicho Kostadinov",
            "Nikolay Shekerdjiev",
            "Denislava Yordanova",
            "Tiana Georgieva"
        ],
        "year": 2026,
        "duration": 164,
        "country": "Alemania, Francia, Bulgaria, Austria",
        "genres": [
            "Drama",
            "Thriller",
            "Crimen"
        ],
        "synopsis": "En Svilengrad, una pequeña ciudad de Bulgaria en la frontera con Turquía y Grecia, Veska, una arqueóloga, se cruza con Said, un viejo conocido al que le han robado el coche. A medida que se reencuentran, Veska se ve cada vez más inmersa en el turbio mundo del que Said ha salido, y pronto se embarca en su propia exploración sobre las redes criminales que se esconden bajo la superficie de esta ciudad aparentemente inocente en las afueras de Europa. Cuando figuras de su pasado comienzan a acecharla, Veska se ve obligada a enfrentarse a la verdad. Tras Western, la cineasta alemana Valeska Grisebach vuelve al género con un thriller fronterizo que combina ficción y documental.",
        "screenings": []
    },
    {
        "id": "escaner-sesion-de-cortometrajes-2026",
        "title": "Escáner - Sesión de cortometrajes",
        "originalTitle": "Escáner - Sesión de cortometrajes",
        "poster": "images/escaner-sesion-de-cortometrajes-2026.jpg",
        "director": "Martí Madaula, Miguel Ariza, Xacio Baño",
        "cast": [],
        "year": 2026,
        "duration": 60,
        "country": "España, Estados Unidos, Francia, Alemania",
        "genres": [
            "Cortometraje"
        ],
        "synopsis": "Sesión de cortometrajes compuesta por tres obras:\n\n- A planet painted by hand (Martí Madaula, España-EE. UU.-Francia-Alemania, 2026, 18’): En el silencioso desierto del suroeste de Estados Unidos, un grupo de científicas simulan la colonización de Marte. Siguen protocolos, registran datos y viven sujetos a horarios precisos; y, sin embargo, en las pausas, lo ordinario se vuelve extraño. Se detiene en esos momentos para preguntarse cómo imaginamos la vida en un mundo que nunca hemos pisado.\n\n- School Shooters: Tú me mataste primero (Miguel Ariza, España-Alemania, 2026, 22’): Tras graduarse, Jaime y Chloe preparan durante el verano una matanza en su instituto. Con el eco de Elephant, de Gus Van Sant, el director vuelve la mirada a una juventud que encuentra en la rebeldía una forma de afirmarse. Un relato atravesado por la angustia adolescente, la nostalgia, el miedo y el amor, donde la pérdida de la amistad duele tanto como crecer.\n\n- 68 metros (Xacio Baño, España, 2026, 20’): Un túnel marca la frontera entre una pequeña aldea del interior de Galicia y el resto del mundo. Entre la posibilidad de salir y el deseo de inventar otro mundo, el cineasta vuelve sobre las imágenes que filmó allí años atrás para adentrarse en el territorio imaginario de la infancia.",
        "screenings": []
    },
    {
        "id": "un-arbre-es-un-arbre-2025",
        "title": "Un arbre és un arbre",
        "originalTitle": "Un arbre és un arbre",
        "poster": "images/un-arbre-es-un-arbre-2025.jpg",
        "director": "Carlos Marqués-Marcet, Aleix Plademunt",
        "cast": [
            "Gloria March"
        ],
        "year": 2025,
        "duration": 87,
        "country": "España",
        "genres": [
            "Documental",
            "Naturaleza"
        ],
        "synopsis": "Old Tjikko: un árbol de 9.550 años que se yergue solitario en la tundra sueca. Surtsey: una isla nacida hace apenas 63 años frente a las costas de Islandia. Lotus gomerythus: el último y único ejemplar conocido de una especie vegetal descubierta en las Islas Canarias. A través de estos tres principales ejes de observación, y de muchas otras imágenes reunidas mediante un proceso que se prolongó durante más de diez años, el fotógrafo Aleix Plademunt y el cineasta Carlos Marqués-Marcet plantean una meditación sobre cómo construimos nuestro mundo a partir de la mirada y sobre la compleja relación entre las imágenes y la palabra hablada.",
        "screenings": []
    },
    {
        "id": "le-vertige-unidentified-nonflying-objects-uno-2026",
        "title": "Le vertige + Unidentified Nonflying Objects (UNO)",
        "originalTitle": "Le vertige + Unidentifizierte Unflugobjekte (UUO)",
        "poster": "images/le-vertige-unidentified-nonflying-objects-uno-2026.jpg",
        "director": "Quentin Dupieux, Sasha Svirsky",
        "cast": [],
        "year": 2026,
        "duration": 79,
        "country": "Francia, Alemania",
        "genres": [
            "Animación",
            "Comedia",
            "Cortometraje"
        ],
        "synopsis": "Sesión doble compuesta por dos obras:\n\n- Unidentified Nonflying Objects (UNO) (Unidentifizierte Unflugobjekte (UUO)) (Sasha Svirsky, Alemania, 2026, 12'): Por duradero y estable que parezca, todo orden puede acabar desmoronándose cuando la realidad que queda fuera del sistema irrumpe en él y, como la materia orgánica, crece hasta atravesar los límites que ese orden impone.\n\n- Le vertige (Quentin Dupieux, Francia, 2026, 67'): Jacques va a casa de su amigo Bruno para darle una noticia importante: toda la humanidad vive en una simulación. El siempre provocador y delirante cineasta francés firma una comedia absurda y existencial en animación 3D sobre la filosofía barata y las teorías conspirativas.",
        "screenings": []
    },
    {
        "id": "seize-moments-de-ma-vie-ghazal-e-sorkh-2026",
        "title": "Seize moments de ma vie + Ghazal-e Sorkh",
        "originalTitle": "Seize moments de ma vie + Ghazal-e Sorkh",
        "poster": "images/seize-moments-de-ma-vie-ghazal-e-sorkh-2026.jpg",
        "director": "Albert Serra, Maryam Tafakory",
        "cast": [
            "Ingrid Caven",
            "Molforts"
        ],
        "year": 2026,
        "duration": 105,
        "country": "Francia, España, Irán, Reino Unido",
        "genres": [
            "Documental",
            "Música",
            "Cortometraje"
        ],
        "synopsis": "Sesión doble compuesta por dos obras:\n\n- Ghazal-e Sorkh (Maryam Tafakory, Irán-Reino Unido-Francia, 2026, 19'): En 1976 se hizo un llamamiento a boicotear el Festival de Artes de Shiraz. Algunos artistas de renombre internacional se sumaron de inmediato. Otros lo hicieron a regañadientes. «Los gigantes no vienen este año», escribió el diario iraní Kayhan. Entre fragmentos de películas encargadas por el sah y las películas y los libros prohibidos en aquellos mismos años, se entretejen historias que nacen de poemas «generadores de delitos». Todas vuelven a un fuego que nunca dejó de arder.\n\n- Seize moments de ma vie (Albert Serra, Francia-España, 2026, 86'): En un gesto apoteósico, Ingrid Caven y los bañolinos Molforts se encuentran en un concierto único, catártico y anárquico que conmemora toda una vida dedicada al arte. Lejos de ser una recapitulación crepuscular o el testamento de una carrera, Seize moments de ma vie celebra la vanguardia, la pulsión creativa y la inspiración que trasciende en una experiencia cinematográfica singular.",
        "screenings": []
    },
    {
        "id": "heil-jupiter-2026",
        "title": "Heil Jupiter!",
        "originalTitle": "Heil Jupiter!",
        "poster": "images/heil-jupiter-2026.jpg",
        "director": "Carlos Reygadas",
        "cast": [
            "Morgan Krantz",
            "Monica Calle",
            "Neli de la Rosa",
            "Alexis Sánchez Alonso",
            "Flor de León",
            "Alexis Said Villa de León"
        ],
        "year": 2026,
        "duration": 150,
        "country": "México, Polonia, Noruega, Dinamarca, Suiza",
        "genres": [
            "Drama"
        ],
        "synopsis": "Rodeados por las grandiosas rocas de una playa mexicana, dos parejas de jóvenes pintores se saltan las normas morales establecidas, mientras una extraña y oscura figura los observa. Su audacia será juzgada y castigada, sellando sus destinos para siempre. El cineasta mexicano vuelve a ensanchar los límites del cine en este ataque frontal al poder, la falsa moral y a la violencia.",
        "screenings": []
    },
    {
        "id": "the-end-of-it-2026",
        "title": "The End of It",
        "originalTitle": "The End of It",
        "poster": "images/the-end-of-it-2026.jpg",
        "director": "María Martínez Bayona",
        "cast": [
            "Rebecca Hall",
            "Gael García Bernal",
            "Noomi Rapace",
            "Beanie Feldstein",
            "David Verdaguer",
            "Susan Wokoma",
            "Pål Sverre Hagen",
            "Kristine Kujath Thorp",
            "Alba Tonini"
        ],
        "year": 2026,
        "duration": 101,
        "country": "España, Reino Unido, Noruega",
        "genres": [
            "Ciencia ficción",
            "Drama"
        ],
        "synopsis": "La inmortalidad también cansa. En un futuro distópico donde la vida eterna ya es una realidad, Claire, una reconocida artista convertida en joyera de lujo, decide poner fin a una existencia consumida por el aburrimiento justo antes de cumplir 250 años. Decidida a convertir su despedida en una última reivindicación artística, su deseo choca con quienes no están preparados para dejarla marchar. Con Rebecca Hall, Gael García Bernal y Noomi Rapace al frente del reparto, esta ópera prima combina humor, terror y ciencia ficción para explorar la obsesión por la eterna juventud.",
        "screenings": []
    },
    {
        "id": "inauguracion-viva-carmen-daughters-of-the-late-colonel-2026",
        "title": "Inauguración: ¡Viva Carmen! + Daughters of the Late Colonel",
        "originalTitle": "Carmen, l'oiseau rebelle + Daughters of the Late Colonel",
        "poster": "images/inauguracion-viva-carmen-daughters-of-the-late-colonel-2026.jpg",
        "director": "Sébastien Laudenbach, Elizabeth Hobbs",
        "cast": [],
        "year": 2026,
        "duration": 99,
        "country": "Francia, Luxemburgo, Reino Unido",
        "genres": [
            "Animación",
            "Drama",
            "Musical",
            "Cortometraje"
        ],
        "synopsis": "Sesión inaugural de ANIMARIO compuesta por dos obras:\n\n- Daughters of the Late Colonel (Elizabeth Hobbs, Reino Unido, 2026, 9’): Adaptación del relato homónimo de Katherine Mansfield (1920). Dos hermanas de mediana edad se encuentran perdidas tras la muerte de su padre, un hombre controlador de mal carácter. La visita de un sacerdote las anima a comenzar sus vidas de nuevo.\n\n- ¡Viva Carmen! (Carmen, l'oiseau rebelle) (Sébastien Laudenbach, Francia, Luxemburgo, 2026, 90'): Andalucía, 1840. Salva, un muchacho de 13 años que acompaña a un molinero ciego, regresa a Sevilla y queda fascinado por Carmen, una joven de voz extraordinaria. Cuando un presagio anuncia su muerte, reúne a Belén y a una pandilla de niños callejeros para desafiar al destino. De las tabernas a los tejados, de las minas a la plaza de toros, la ciudad se convierte en escenario de aventuras. Sébastien Laudenbach vuelve a hacer del dibujo un territorio de libertad: manchas de color, figuras esbozadas y una música que dialoga con Bizet y el flamenco.",
        "screenings": []
    },
    {
        "id": "sesion-3-animario-26-2025-2026",
        "title": "Sesión 3 / ANIMARIO 26",
        "originalTitle": "Sesión 3 / ANIMARIO 26",
        "poster": "images/sesion-3-animario-26-2025-2026.jpg",
        "director": "Niki Lindroth von Bahr, Kiana Naghshineh, Khris Cembe, Marc Torices, Marcy Page, Henri Veermäe",
        "cast": [],
        "year": "2025-2026",
        "duration": 75,
        "country": "Dinamarca, Francia, Suecia, Alemania, España, Canadá, Portugal, Estonia",
        "genres": [
            "Animación",
            "Cortometraje"
        ],
        "synopsis": "Sesión de cortometrajes de ANIMARIO 26 compuesta por cinco obras:\n\n- The End (Niki Lindroth von Bahr, Dinamarca-Francia-Suecia, 2026, 17’): Una historia sobre la muerte y la existencia ambientada en un gran aeropuerto internacional.\n\n- With Tapes and Toasts in the Car (Im Auto Tapes und Butterbrot) (Kiana Naghshineh, Alemania-Francia, 2025, 15’): Ante el desvanecimiento de su cuerpo en polvo de estrellas, Shari se da cuenta de lo que realmente le importa. Aborda de manera accesible temas difíciles como la enfermedad o la pérdida.\n\n- La Veritat et rebutja, Cornelius (Khris Cembe, Marc Torices, España, 2026, 17’): En una sesión de terapia, Cornelius intenta comprender su psique fracturada con un optimismo que, en realidad, encubre otra forma de abuso. Primera adaptación de Ruibarbo del cómic original de Marc Torices.\n\n- Virgin Fandango (Marcy Page, Canadá-Portugal, 2026, 11’): Cortometraje musical que utiliza una novedosa técnica de azulejos animados para dar voz a célebres mujeres de la historia en su lucha por la igualdad.\n\n- Uka-Uka (Henri Veermäe, Estonia, 2026, 12’): Un niño de 8 años al cuidado de sus abuelos combate el aburrimiento del verano metiéndose en el maletero del coche, y desde allí observa silencioso e inmóvil el mundo exterior. Cuando salga, su vida será un poco diferente a la de antes.",
        "screenings": [
            {
                "cinema": "Cineteca Madrid",
                "date": "2026-12-11",
                "time": "16:30"
            },
            {
                "cinema": "Cineteca Madrid",
                "date": "2026-12-13",
                "time": "18:00"
            }
        ]
    },
    {
        "id": "amor-azar-y-otras-anomalias-priit-y-olga-parn-1998-2024",
        "title": "Amor, azar y otras anomalías: Priit y Olga Pärn",
        "originalTitle": "Amor, azar y otras anomalías: Priit y Olga Pärn",
        "poster": "images/amor-azar-y-otras-anomalias-priit-y-olga-parn-1998-2024.jpg",
        "director": "Priit Pärn, Olga Pärn",
        "cast": [],
        "year": "1998-2024",
        "duration": 85,
        "country": "Estonia, Francia",
        "genres": [
            "Animación",
            "Cortometraje"
        ],
        "synopsis": "Sesión retrospectiva dedicada a Priit y Olga Pärn compuesta por tres cortometrajes:\n\n- Night Of The Carrots (Porgandite öö) (Priit Pärn, Estonia, 1998, 29'): Controlados por una misteriosa organización, unos personajes bizarros esperan la noche en que todos los conejos dominantes se conviertan en zanahorias. En esta obra, ganadora del Gran Premio del Festival de Animación de Ottawa, Pärn despliega un universo puramente imaginativo, donde su talento visual se une a un extravagante diálogo.\n\n- Divers in the Rain (Tuukrid vihmas) (Priit Pärn, Olga Pärn, Estonia-Francia, 2009, 23'): La segunda obra en común de la pareja artística sigue la romántica imposibilidad entre un buzo diurno y una dentista nocturna desvelada, que se cruzan sin encontrarse, mientras su amor lucha por mantenerse a flote como un barco bajo la lluvia.\n\n- Luna Rossa (Priit Pärn, Olga Pärn, Estonia, 2024, 33'): Terroristas desinhibidos y seductores protagonizan esta colorida obra, que transita entre espacios y dimensiones temporales en una trama de suspense. Mantiene un estilo híbrido entre captura de movimiento, animación dibujada a mano y 3D.",
        "screenings": [
            {
                "cinema": "Cineteca Madrid",
                "date": "2026-12-11",
                "time": "17:00",
                "version": "Sesión no recomendada para menores de 18 años"
            }
        ]
    },
    {
        "id": "sesion-1-animario-26-2025-2026",
        "title": "Sesión 1 / ANIMARIO 26",
        "originalTitle": "Sesión 1 / ANIMARIO 26",
        "poster": "images/sesion-1-animario-26-2025-2026.jpg",
        "director": "Paz del Carre, Lola Degove, Mathias Barnabé, Inès Dolivet, Victor Lesaffre, Sasha Monteiro, Peiwen Tang, Wei Hsin Weng, Jasmine Elsen, Jakub Baniak, Manfei Li, Ru Kuwahata, Max Porter",
        "cast": [],
        "year": "2025-2026",
        "duration": 75,
        "country": "España, Francia, Bélgica, Polonia, Suiza",
        "genres": [
            "Animación",
            "Cortometraje"
        ],
        "synopsis": "Sesión de cortometrajes de ANIMARIO 26 compuesta por siete obras:\n\n- Only Rats (Paz del Carre, España, 2026, 12'): Tras un percance en una estación de metro, una ardilla con prejuicios hacia las ratas descubre que las diferencias entre estos dos tipos de roedores no van mucho más allá de unos cuantos pelos en la cola. Realizado con grabaciones reales de personas sin hogar.\n\n- Le Bain des Sirènes (Lola Degove, Francia, 2026, 15'): Cada año, Rose y Lina, dos hermanas que no están especialmente unidas, tienen que viajar a la costa belga para el tradicional baño de Año Nuevo impuesto por su madre. El problema es que ella ya no está, ha muerto.\n\n- La Volière (Mathias Barnabé, Inès Dolivet, Victor Lesaffre, Sasha Monteiro, Peiwen Tang, Wei Hsin Weng, Francia, 2026, 8'): Una joven sopladora de vidrio que vive sola en un desierto crea un niño de cristal. Preocupada por la fragilidad de su bebé, tendrá que enfrentarse tanto a sus miedos internos como externos.\n\n- Two ice creams please (Jasmine Elsen, Bélgica, 2025, 12'): Durante sus vacaciones, dos mujeres jóvenes se pierden en una selva tropical. Tras deambular durante días, aumenta la irritación entre ambas. A medida que los sueños sobre helados se infiltran cada vez más en su realidad, se vuelven conscientes de su propia vulnerabilidad.\n\n- The Nest (Gniazdo) (Jakub Baniak, Polonia, 2026, 10'): Cuando un hombre ignora una presencia inquietante en su hogar, el espacio que antes controlaba empieza a transformarse, a desmoronarse y a consumir lentamente todo a su paso.\n\n- The Taste of Pineapple Bread (Manfei Li, Suiza, 2026, 10'): Una joven regresa, a través de un mapa virtual, al mundo de su infancia para volver a sentirse cerca de su difunto abuelo.\n\n- Cartoon Physics (Ru Kuwahata, Max Porter, Francia, 2026, 7'): Cuando una niña descubre un pájaro muerto en el patio trasero, su madre se esfuerza por proteger su capacidad de asombro, aun sabiendo que tarde o temprano deberá enfrentarse a la verdad.",
        "screenings": [
            {
                "cinema": "Cineteca Madrid",
                "date": "2026-12-11",
                "time": "19:30"
            },
            {
                "cinema": "Cineteca Madrid",
                "date": "2026-12-12",
                "time": "16:30"
            }
        ]
    },
    {
        "id": "trazando-el-camino-1962-1982",
        "title": "Trazando el camino",
        "originalTitle": "Trazando el camino",
        "poster": "images/trazando-el-camino-1962-1982.jpg",
        "director": "Elbert Tuganov, Rein Raamat, Heino Pars, Riho Unt, Hardi Volmer, Priit Pärn",
        "cast": [],
        "year": "1962-1982",
        "duration": 80,
        "country": "URSS",
        "genres": [
            "Animación",
            "Cortometraje"
        ],
        "synopsis": "Sesión retrospectiva que reúne obras clave de la animación estonia compuesta por seis cortometrajes:\n\n- An Almost Unbelievable Story (Peaaegu uskumatu lugu) (Elbert Tuganov, URSS, 1962, 9'): Para romper la huelga de sus trabajadores, el dueño de una fábrica los reemplaza por monos, a quienes solo tiene que pagar con plátanos. Esta sátira social poco conocida y aparentemente concebida como propaganda anticapitalista, resulta hoy sorprendentemente actual.\n\n- Hell (Põrgu) (Rein Raamat, URSS, 1962, 17'): Basada en tres grabados apocalípticos de Eduard Viiralt, esta obra maestra frenética transforma su universo en una visión inquietante de la decadencia, la guerra y la destrucción con un mensaje vigente ante las amenazas de cada época.\n\n- Nail I (Nael I) (Heino Pars, URSS, 1972, 9'): Cuatro historias protagonizadas por clavos animados que satirizan con humor negro los defectos humanos, desde el alcoholismo hasta el servilismo y el abuso de poder. Mediante la animación stop-motion y una alegoría audaz, la obra logra criticar la sociedad soviética pese a la censura.\n\n- Tyll the Giant (Suur Tõll) (Rein Raamat, URSS, 1980, 14'): Un gigante protege su tierra de los invasores y desafía a la muerte en combate. Encarnación de los ideales y aspiraciones del pueblo, este héroe legendario del folclore estonio cobra vida a través de los originales diseños del artista Jüri Arrak.\n\n- The War (Sõda) (Riho Unt, Hardi Volmer, URSS, 1980, 17'): Un murciélago vive en un molino y lucha contra las ratas y los cuervos por su libertad. Es una guerra entre adversarios desiguales en la que se imponen la astucia, la sabiduría y la habilidad.\n\n- The Triangle (Kolmnurk) (Priit Pärn, URSS, 1982, 15'): El matrimonio de Viktor y Julia está atrapado en la rutina. Cuando aparece Eduard, un intruso que conquista la atención de Julia y se apropia de la comida, aflora una sátira absurda y erótica sobre el deseo, los roles de género y las tensiones sociales de la Estonia soviética.",
        "screenings": [
            {
                "cinema": "Cineteca Madrid",
                "date": "2026-12-11",
                "time": "20:00"
            }
        ]
    },
    {
        "id": "contemporaneos-nuevas-voces-2017-2024",
        "title": "Contemporáneos: Nuevas voces",
        "originalTitle": "Contemporáneos: Nuevas voces",
        "poster": "images/contemporaneos-nuevas-voces-2017-2024.jpg",
        "director": "Sander Joon, Mari Kivi, Chintis Lundgren, Anu-Laura Tuttelberg, Martinus Klemet, Lucija Mrzljak, Morten Tšinakov",
        "cast": [],
        "year": "2017-2024",
        "duration": 80,
        "country": "Estonia, Croacia, Canadá, Lituania",
        "genres": [
            "Animación",
            "Cortometraje"
        ],
        "synopsis": "Sesión dedicada a la nueva generación de animadores estonios compuesta por seis cortometrajes:\n\n- Sierra (Sander Joon, Estonia, 2022, 16'): Un padre y su hijo están perdiendo una carrera y para ganar, el niño se transforma en un neumático. Inspirada en la infancia del director, esta comedia negra incluye fragmentos de un stop-motion realizado por el padre de Joon durante la época soviética.\n\n- Eating Time (Ajasööja) (Mari Kivi, Estonia, 2022, 16'): Tras una explosión, una anciana aparece en el taller de un zapatero y emprende un viaje por un laberinto de recuerdos. Entre el presente y su infancia, recorre pasillos y estancias de su memoria en un intento de atravesar el tiempo y reencontrarse con su pasado.\n\n- Manivald (Chintis Lundgren, Estonia-Croacia-Canadá, 2017, 13'): Manivald, un zorro de 33 años, sobrecualificado y desempleado, vive bajo la sombra de su madre dominante. Su cómoda pero insatisfactoria rutina da un giro cuando Toomas, un atractivo lobo técnico, llega para reparar la lavadora y, de paso, sus complicadas vidas.\n\n- On Weary Wings Go By (Linnud läinud) (Anu-Laura Tuttelberg, Estonia-Lituania, 2024, 11'): Un poema invernal sobre la naturaleza nórdica. Mientras los días se acortan y el sol desciende, las aves emigran y los animales e insectos de porcelana se refugian del frío. Solo una pequeña niña de porcelana vaga sin rumbo por un paisaje desolado.\n\n- Yummy (Martinus Klemet, Estonia, 2024, 9'): Julia trabaja como catadora de comida para perros pero, tras una ruptura, la comida de perros nunca volverá a saber igual. Combina surrealismo, arte pop, elementos grotescos y humor.\n\n- Eeva (Lucija Mrzljak, Morten Tšinakov, Estonia-Croacia, 2023, 16'): En el funeral de su marido, Eva afronta un día marcado por la lluvia, el llanto y el vino. La muerte de un pájaro carpintero mensajero y una serie de sueños revelan fragmentos de su historia.",
        "screenings": [
            {
                "cinema": "Cineteca Madrid",
                "date": "2026-12-11",
                "time": "20:30"
            }
        ]
    },
    {
        "id": "mu-ki-ra-2026",
        "title": "Mu-Ki-Ra",
        "originalTitle": "Mu-Ki-Ra",
        "poster": "images/mu-ki-ra-2026.jpg",
        "director": "Estefanía Piñeres",
        "cast": [
            "Carlos Jean",
            "Ricardo Scioville",
            "Carmenza Gómez",
            "Maria Fernanda Marin",
            "Witsey Mena Castro",
            "Isa Mosquera"
        ],
        "year": 2026,
        "duration": 81,
        "country": "Colombia, España",
        "genres": [
            "Animación",
            "Aventuras",
            "Musical",
            "Infancia",
            "Monstruos"
        ],
        "synopsis": "Cleo tiene trece años y vive en un territorio donde la selva parece engendrar monstruos. Cuando uno de ellos se lleva a su hermano Martín, decide internarse en la espesura para recuperarlo. La acompañan Iolo, una anciana con poderes mágicos, y una osa hormiguera tan divertida como imprevisible. Pero bajo el pelaje de las criaturas se esconde un secreto que cambiará su manera de mirar la naturaleza. La colombiana Estefanía Piñeres Duque, autora del corto Color-ido, debuta en el largometraje con una aventura musical en animación 2D, coproducida por Abano Producións. Una historia para público familiar que entrelaza la amistad, la imaginación y el respeto por los saberes indígenas.",
        "screenings": [
            {
                "cinema": "Cineteca Madrid",
                "date": "2026-12-12",
                "time": "12:00"
            }
        ]
    },
    {
        "id": "panorama-de-animacion-espanola-animario-26-2025-2026",
        "title": "Panorama de animación española / ANIMARIO 26",
        "originalTitle": "Panorama de animación española / ANIMARIO 26",
        "poster": "images/panorama-de-animacion-espanola-animario-26-2025-2026.jpg",
        "director": "Ala Nunu, María Pulido, Aline Romero, Anna Solanas, Marc Riba, Eliana Fernández, María Ruisánchez, Álvaro León, David Navarro, Julia Hernández, Inés Matos, Lautaro Machuca, Comandante Bebé, Pau López, Gerardo del Hierro",
        "cast": [],
        "year": "2025-2026",
        "duration": 85,
        "country": "España, Portugal, Polonia, Argentina, México",
        "genres": [
            "Animación",
            "Cortometraje"
        ],
        "synopsis": "Sesión de cortometrajes de ANIMARIO 26 dedicada a la animación española compuesta por diez obras:\n\n- Al principi (Ala Nunu, España-Portugal-Polonia, 2026, 11’): Tres historias inspiradas en aves del paraíso sin patas, y en el gran sacrificio de hámsters y tardígrados en la Luna que muestran el esfuerzo humano por la preservación a través del control de la narrativa.\n\n- Tsunami (María Pulido, España, 2026, 9’): Mientras vacía la casa costera de su abuela, Ana halla la última foto con su abuela antes de que falleciera. Entonces una ola irrumpe, el tsunami lo arrasa todo y comprende que la casa no es el hogar.\n\n- Azul: La última semilla (Aline Romero, España, 2026, 9’): Tras un largo periodo de sequía, la joven guardiana Azul emprende un peligroso viaje con su mejor amigo Tlacu para proteger la última semilla, la única esperanza para la vida que les queda.\n\n- Sota el sol (Anna Solanas, Marc Riba, España, 2026, 7’): Un abrasador día de verano. Un campo inmenso. Un coche. Roc quiere saberlo todo. Rita ya lo sabe todo. Inspirado en diálogos infantiles reales.\n\n- Tina (Eliana Fernández, España, 2026, 6’): Una joven deprimida adopta a una perra con la esperanza de que sea su salvación, pero la perra está peor que ella y la relación no funciona.\n\n- CALM, el último cuento de Horacio Quiroga (María Ruisánchez, Álvaro León, España-Argentina-México, 2026, 9’): Inspirado en el universo literario de Horacio Quiroga, narra la última noche en un hospital de Buenos Aires del escritor argentino mientras se enfrenta a sus recuerdos y obsesiones.\n\n- Mi juego (David Navarro, España, 2025, 7’): En un videoclub que agoniza, un empleado nostálgico de otros tiempos decide romper su monotonía con un peligroso juego que pone en riesgo la vida de los clientes y la suya propia.\n\n- Michelle (Julia Hernández, Inés Matos, Lautaro Machuca, España, 2026, 6’): Jake es un hombre afligido tras el trágico final de su relación amorosa con Michelle. Desesperado por enmendar sus errores, se obsesiona por recuperar esta relación pasada.\n\n- Unplug (Comandante Bebé, España, 2026, 10’): Yoni tiene una única misión: asearse y volver rápido a su siguiente clase. Así es como se sumergirá literalmente en la dimensión desconocida de su propio cuerpo.\n\n- La Llama (Turbo - Pau López, Gerardo del Hierro, España, 2026, 7’): Recorrido visual por más de un siglo de creatividad española. Forma parte de la campaña “Where Talent Ignites” de Audiovisual From Spain (ICEX).",
        "screenings": [
            {
                "cinema": "Cineteca Madrid",
                "date": "2026-12-12",
                "time": "17:30"
            }
        ]
    },
    {
        "id": "ulo-pikkov-objetos-contra-el-olvido-2011-2024",
        "title": "Ülo Pikkov: Objetos contra el olvido",
        "originalTitle": "Ülo Pikkov: Objetos contra el olvido",
        "poster": "images/ulo-pikkov-objetos-contra-el-olvido-2011-2024.jpg",
        "director": "Ülo Pikkov",
        "cast": [],
        "year": "2011-2024",
        "duration": 45,
        "country": "Estonia",
        "genres": [
            "Animación",
            "Documental",
            "Cortometraje"
        ],
        "synopsis": "Sesión retrospectiva dedicada a la animación documental de Ülo Pikkov compuesta por seis cortometrajes:\n\n- Sewing Machine (Õmblusmasin) (Ülo Pikkov, Estonia, 2024, 17'): El destino de su bisabuela sirve a Pikkov para evocar la historia de Petseri, marcada por la violencia bolchevique y la Guerra de Independencia de Estonia. Entre las primeras imágenes filmadas de la ciudad por un voluntario danés, quizá también perdura su figura.\n\n- Body Memory (Keha mälu) (Ülo Pikkov, Estonia, 2011, 9'): Durante las deportaciones soviéticas de 1949, un manzano presencia cómo los compañeros de clase del padre del director desaparecen rumbo a Siberia. A través de la animación stop-motion, el árbol dibuja los recuerdos del terror, el miedo y la crueldad que permanecen inscritos en la memoria colectiva.\n\n- Tik-Tak (Ülo Pikkov, Estonia, 2014, 10'): En un taller de relojería de Tallin destruido durante la Segunda Guerra Mundial, un relojero y un ratón emprenden una persecución que se convierte en una carrera contra el tiempo. Recuperando los relojes originales del edificio, Pikkov reflexiona sobre el paso de la vida, la inevitabilidad de la muerte y el deseo de alcanzar la eternidad.\n\n- The Tortoise and the Hare (Kilpkonn ja jänes) (Ülo Pikkov, Estonia, 2020, 9’): Los viajes en coche para acompañar a su madre enferma al tratamiento se convierten para el autor en un registro de momentos cotidianos que acabarán siendo recuerdos. Inspirada en la fábula de la liebre y la tortuga, la película reflexiona sobre el tiempo, la muerte y la despedida.\n\n- ’Til We Meet Again (Taaskohtumine) (Ülo Pikkov, Estonia, 2021, 14’): Tras la evacuación de Ruhnu durante la Segunda Guerra Mundial, algunos de sus antiguos habitantes regresan a la isla en busca de los vestigios de sus vidas pasadas. Piedras, plumas y casas supervivientes reconstruyen una memoria frágil, animada con materiales recogidos de la propia naturaleza.\n\n- Empty Space (Tühi ruum) (Ülo Pikkov, Estonia, 2016, 11'): Una niña juega con los muebles en miniatura de una casa mientras la luz entra por las ventanas. Tras esta escena cotidiana se esconde una historia de ausencia: durante la ocupación soviética, su padre pasó diez años oculto en el sótano familiar. Al salir, le regaló una réplica de su hogar, pero ya era demasiado tarde para recuperar su infancia.",
        "screenings": [
            {
                "cinema": "Cineteca Madrid",
                "date": "2026-12-12",
                "time": "17:30"
            }
        ]
    },
    {
        "id": "sesion-2-animario-26-2025-2026",
        "title": "Sesión 2 / ANIMARIO 26",
        "originalTitle": "Sesión 2 / ANIMARIO 26",
        "poster": "images/sesion-2-animario-26-2025-2026.jpg",
        "director": "Alexandre Siqueira, Zsuzsana Kreif, Carolina Batista, Kaspar Jancis, María Manero Muro",
        "cast": [],
        "year": "2025-2026",
        "duration": 69,
        "country": "Francia, Portugal, España, Hungría, Estonia",
        "genres": [
            "Animación",
            "Cortometraje"
        ],
        "synopsis": "Sesión de cortometrajes de ANIMARIO 26 compuesta por cinco obras:\n\n- Terminal (Alexandre Siqueira, Francia-Portugal-España, 2026, 16’): Jorge es un hombre de unos 50 años que regresa a la casa de su madre tras más de treinta años viajando por el mundo.\n\n- Adgwa-Ata (Zsuzsana Kreif, Hungría-Francia, 2026, 16’): Tres chicas adolescentes en un mundo tropical son secuestradas por una misteriosa tribu de mujeres para que domen a sus animales espirituales y entren en contacto con su dimensión divina. Animación 2D sin diálogos.\n\n- A Última Meia (My Oddly Unexpected Bond) (Carolina Batista, Portugal, 2025, 10’): En un pueblo donde todos controlan la imagen que transmiten a los demás, una niña traviesa crea una marioneta con un calcetín robado a sus vecinos. Tras infiltrarse en la lavandería central, se desata un clima de miedo y ansiedad cuando todos empiecen a recibir paquetes incompletos de ropa.\n\n- Penguin (Pingviin) (Kaspar Jancis, Estonia-Francia, 2026, 15’): Un hombre regresa de la Antártida con un regalo inusual para su pareja, lo que provoca un cambio en la relación difícil de asimilar.\n\n- Con café (Cuentos con la C) (María Manero Muro, Francia-España, 2026, 12’): Un poema en forma de animación experimental creado solo con palabras que empiezan por la letra C, y que conduce a un viaje hacia el subconsciente de una protagonista que se busca a sí misma en la espuma del café en el que está absorta.",
        "screenings": [
            {
                "cinema": "Cineteca Madrid",
                "date": "2026-12-12",
                "time": "19:00"
            },
            {
                "cinema": "Cineteca Madrid",
                "date": "2026-12-13",
                "time": "16:30"
            }
        ]
    },
    {
        "id": "contemporaneos-cuerpos-instintos-y-otros-monstruos-1999-2009",
        "title": "Contemporáneos: Cuerpos, instintos y otros monstruos",
        "originalTitle": "Contemporáneos: Cuerpos, instintos y otros monstruos",
        "poster": "images/contemporaneos-cuerpos-instintos-y-otros-monstruos-1999-2009.jpg",
        "director": "Janno Põldma, Jelena Girlin, Mari-Liis Bassovskaja (Karula), Priit Tender, Rao Heidmets, Kaspar Jancis",
        "cast": [],
        "year": "1999-2009",
        "duration": 73,
        "country": "Estonia",
        "genres": [
            "Animación",
            "Cortometraje"
        ],
        "synopsis": "Sesión dedicada a la generación postsoviética de animadores estonios compuesta por cinco cortometrajes:\n\n- On the Possibility of Love (Armastuse võimalikkusest) (Janno Põldma, Estonia, 1999, 15'): A través de diversas interacciones entre personas y otros seres vivos, Janno Põldma nos convence de que la vida es mucho más diversa, compleja e imprevisible de lo que imaginamos, y cuestiona la naturaleza y los límites de las relaciones y el amor.\n\n- The Table (Laud) (Jelena Girlin, Mari-Liis Bassovskaja (Karula), Estonia, 2004, 20’): Roza ha tenido muchos hijos, cada uno de un hombre diferente. La protagonista es Rita, su hija menor, cuyo destino, como el de su madre, es soportar el esfuerzo y el dolor del parto.\n\n- Mont Blanc (Priit Tender, Estonia, 2001, 11'): Un hombre japonés abandona a una mujer francesa por una montaña. Una película sobre la búsqueda eterna del pico: demasiado cerca para poder verlo, porque se encuentra en el propio corazón.\n\n- Instinct (Instinkt) (Rao Heidmets, Estonia, 2003, 10'): Dios mantiene el orden en un paraíso de disco plano mientras el Diablo experimenta con la creación hasta dar vida a una mujer que trastoca el sistema. Rao Heidmets reinterpreta el mito bíblico con humor, fantasía, una ambigua y profundamente machista reflexión sobre el instinto humano de superar los límites.\n\n- Crocodile (Krokodill) (Kaspar Jancis, Estonia, 2009, 17'): Un cantante de ópera en decadencia conoce a una mujer que esconde un monstruoso secreto. Con humor negro y melancolía, retrata la soledad y la búsqueda de conexión humana en la gris monotonía de los bloques de viviendas de la Estonia postsoviética.",
        "screenings": [
            {
                "cinema": "Cineteca Madrid",
                "date": "2026-12-12",
                "time": "19:30"
            }
        ]
    },
    {
        "id": "o-filho-da-puta-2026",
        "title": "O Filho da Puta",
        "originalTitle": "O filho da puta",
        "poster": "images/o-filho-da-puta-2026.jpg",
        "director": "Erica Rocha, Otto Guerra, Tânia Anaya, Sávio Leite",
        "cast": [],
        "year": 2026,
        "duration": 73,
        "country": "Brasil",
        "genres": [
            "Animación",
            "Drama",
            "Prostitución"
        ],
        "synopsis": "En Veredas, una pequeña ciudad de Minas Gerais, la Casa Rosa es el burdel que regenta la madre de Ismael. A él todos lo llaman “O Filho da Puta” (el hijo de puta). Harto de cargar con ese nombre y con una vida que parece escrita de antemano, emprende con su perro Bacalhau un viaje hacia la costa en busca del padre ausente. Sus cuatro directores convierten el trayecto en una odisea brasileña de humor áspero, ternura inesperada y dibujo sin domesticar. Una road movie a pie, fresca y divertida.",
        "screenings": [
            {
                "cinema": "Cineteca Madrid",
                "date": "2026-12-12",
                "time": "20:30"
            }
        ]
    },
    {
        "id": "clasicos-deliciosos-para-peques-1965-1991",
        "title": "Clásicos deliciosos para peques",
        "originalTitle": "Delightful Classics for Little Ones",
        "poster": "images/clasicos-deliciosos-para-peques-1965-1991.jpg",
        "director": "Avo Paistik, Rao Heidmets, Priit Pärn, Heino Pars, Elbert Tuganov",
        "cast": [],
        "year": "1965-1991",
        "duration": 58,
        "country": "URSS, Estonia",
        "genres": [
            "Animación",
            "Infancia",
            "Cortometraje"
        ],
        "synopsis": "Sesión infantil de animación compuesta por seis cortometrajes:\n\n- Coloured Pencils (Värvipliiatsid) (Avo Paistik, URSS, 1973, 10’): La historia de tres amigos –un lápiz rojo, otro amarillo y otro azul– y de un trozo de lápiz negro pendenciero, cuyas travesuras disgustan a los demás. La colorida paleta abstracta de esta pequeña joya de la animación dibujada está libre de diálogos, pero acompañada por las composiciones de Arvo Pärt.\n\n- The Gnome’s Tree (Päkapikupuu) (Rao Heidmets, Estonia, 1991, 10'): Antes de Navidad, despierta un mundo de enanitos blancos que fabrican regalos con nieve y hielo. A medida que trabajan, ellos mismos van adquiriendo color, y su mundo cobra sentido.\n\n- …And Plays Tricks (…Ja teeb trike) (Priit Pärn, URSS, 1978, 10'): Un oso intenta entretener a los animales del bosque con su capacidad mágica de transformarse en cualquier cosa, pero solo consigue irritarlos. Cuando estos deciden perseguirlo, debe recurrir a otro truco para salvarse.\n\n- Jack and the Robot (Jaak ja robot) (Heino Pars, URSS, 1965, 11'): Jack construye un robot capaz de hacerlo todo, pero se vuelve tan perezoso que lo envía a la escuela en su lugar. El robot se harta de su holgazanería y lo castiga.\n\n- Klaabu, Nipi and the Fish (Klaabu, Nipi ja tige kala) (Avo Paistik, URSS, 1979, 9'): Klaabu y Nipi navegan por el mar en un barco gramófono y se encuentran con un pez que se los traga. Dentro de su vientre, los amigos montan un circo hasta que el buen humor y la diversión vencerán al mal.\n\n- Sisters (Õed) (Elbert Tuganov, URSS, 1974, 8'): Una divertida historia sobre dos hermanas pendencieras que se pelean constantemente desde la infancia hasta la vejez. Combinando ficción y animación de marionetas, añade a su dulzura las composiciones para piano de Arvo Pärt.",
        "screenings": [
            {
                "cinema": "Cineteca Madrid",
                "date": "2026-12-13",
                "time": "12:00"
            }
        ]
    },
    {
        "id": "mirando-al-futuro-2012-2025",
        "title": "Mirando al futuro",
        "originalTitle": "Mirando al futuro",
        "poster": "images/mirando-al-futuro-2012-2025.jpg",
        "director": "Nata Metlukh, Anu-Laura Tuttelberg, Sander Joon, Leonid Shmelkov, Piret Potter, Andrea Gudino, Evridiki Papaiakovou, Rebeka Kruus, Milly Yencken, Natalia Mirzoyan",
        "cast": [],
        "year": "2012-2025",
        "duration": 76,
        "country": "Estonia",
        "genres": [
            "Animación",
            "Cortometraje"
        ],
        "synopsis": "Sesión que reúne obras de estudiantes de animación de EKA (Academia de Artes de Estonia) compuesta por once cortometrajes:\n\n- Pura vida (Nata Metlukh, Estonia, 2018, 10’): Cuatro amigos viajan a un paraíso tropical en busca de aventuras, pero nada sale como esperaban. Entre contratiempos y situaciones inesperadas, descubrirán que, como dice el refrán: «Como en casa, en ningún sitio».\n\n- Fly Mill (Kärbeste veski) (Anu-Laura Tuttelberg, Estonia, 2012, 7’): En un campo otoñal, unos cazadores y unas moscas que deambulan aturdidas por la ventana del ático de un molino parecen estar misteriosamente conectados.\n\n- Procrastination (Nata Metlukh, Estonia, 2018, 1’): Un pájaro intenta cumplir con una fecha límite. Con un estilo de dibujo extremamente sencillo, como un garabato trazado a toda prisa ante la implacable fuga del tiempo, la autora consigue expresar el bloqueo mental, la ansiedad y el estrés detrás de la procrastinación.\n\n- Sounds Good (Sander Joon, Estonia, 2018, 10’): Un técnico de sonido emprende una misión surrealista: grabar el sonido de unas setas al crecer. A través de una animación minimalista y un paisaje sonoro experimental, el cortometraje invita a redescubrir con humor nuestra percepción del mundo y el arte de escuchar.\n\n- Pearlfall (Leonid Shmelkov, Estonia, 2017, 3’): ¡Cuidado con la caída de peras! Puede ocurrir en cualquier momento, por lo que conviene estar preparado. Pero los papeles siempre pueden invertirse.\n\n- Soul Bird (Hingelind) (Piret Potter, Estonia, 2024, 6’): Una obra estilizada en blanco y negro, protagonizada por una niña llena de energía que descubre un pájaro muerto. Al ver cómo su alma se adentra en el bosque, decide seguirla por curiosidad y acaba en el oscuro mundo de los espíritus, desde donde deberá encontrar el camino de vuelta a casa.\n\n- Anima Natura (Andrea Gudino, Estonia, 2024, 6’): Un paisaje desaparece y el viento transforma aquello que parecía inamovible, a veces como un aliento de vida, otras como una catástrofe. Ante el cambio constante, un cuaderno de paisajes busca preservar su huella y capturar lo efímero en este experimento sensorial.\n\n- Poppy Flowers (Evridiki Papaiakovou, Estonia, 2024, 4’): A través de los rituales que compartió con su madre, una hija reconstruye recuerdos en busca de la reconciliación. La película de 35 mm se convierte en un archivo de la memoria, donde incluso los fotogramas en blanco revelan las huellas de una relación compleja.\n\n- The Juggler’s Guide (Rebeka Kruus, Estonia, 2023, 3’): La vida de un talentoso malabarista da un giro inesperado cuando le roban sus preciadas bolas. Decidido a recuperarlas, emprende una aventura surrealista junto a conejos acróbatas y ranas bailarinas.\n\n- The Eastern Rain (Milly Yencken, Estonia, 2023, 9’): ¿Qué ocurriría si lloviera dentro de casa, pero nunca en el exterior? ¿Dónde buscaríamos refugio? Una obra abstracta y visualmente rica que transita entre el blanco y negro y el color, entre la gráfica y la pintura.\n\n- Winter In March (Natalia Mirzoyan, Estonia, 2025, 16’): Eco de la guerra de Ucrania, sigue a una joven pareja que huye de la represión estatal, pero cuyo escape se transforma en una pesadilla surrealista.",
        "screenings": [
            {
                "cinema": "Cineteca Madrid",
                "date": "2026-12-13",
                "time": "18:00"
            }
        ]
    },
    {
        "id": "tarkan-vs-the-vikings-1971",
        "title": "Tarkan vs The Vikings",
        "originalTitle": "Tarkan Viking kani",
        "poster": "images/tarkan-vs-the-vikings-1971.jpg",
        "director": "Mehmet Aslan",
        "cast": [
            "Kartal Tibet",
            "Eva Bender",
            "Seher Seniz",
            "Fatma Belgen",
            "Bilal Inci",
            "Tarik Sebnem",
            "Atif Kaptan",
            "Hüseyin Alp",
            "Yusuf Sezer"
        ],
        "year": 1971,
        "duration": 86,
        "country": "Turquía",
        "genres": [
            "Aventuras",
            "Fantasía"
        ],
        "synopsis": "Tarkan, un poderoso guerrero, sirve como protector de Yonca. El malvado vikingo Toro y sus esbirros consiguen secuestrar a Yonca, por lo que Tarkan deberá combatirlos y liberar a su protegida.",
        "screenings": [
            {
                "cinema": "mk2 Cine Paz",
                "date": "2026-12-11",
                "time": "22:30"
            }
        ]
    },
    {
        "id": "india-song-1975",
        "title": "India Song",
        "originalTitle": "India Song",
        "poster": "images/india-song-1975.jpg",
        "director": "Marguerite Duras",
        "cast": [
            "Delphine Seyrig",
            "Michael Lonsdale",
            "Mathieu Carrière",
            "Claude Mann",
            "Vernon Dobtcheff",
            "Didier Flamand"
        ],
        "year": 1975,
        "duration": 120,
        "country": "Francia",
        "genres": [
            "Drama",
            "Romance",
            "Años 30",
            "Cine experimental",
            "Colonialismo"
        ],
        "synopsis": "Recreación de la India de los años 30 a través de la historia de Anne-Marie, la esposa del vice-cónsul francés en el país. Harta del tedio cotidiano en que se ha convertido su vida, la mujer inicia una serie de aventuras amorosas que su marido conoce, pero pretende ignorar.",
        "screenings": []
    },
    {
        "id": "miracolo-a-milano-1951",
        "title": "Miracolo a Milano",
        "originalTitle": "Miracolo a Milano",
        "poster": "images/miracolo-a-milano-1951.jpg",
        "director": "Vittorio De Sica",
        "cast": [
            "Francesco Golisano",
            "Emma Gramatica",
            "Paolo Stoppa",
            "Guglielmo Barnabò",
            "Flora Cambi",
            "Brunella Bovo",
            "Alba Arnova",
            "Anna Carena",
            "Virgilio Riento",
            "Arturo Bragaglia"
        ],
        "year": 1951,
        "duration": 92,
        "country": "Italia",
        "genres": [
            "Comedia",
            "Drama",
            "Fantástico",
            "Pobreza",
            "Neorrealismo",
            "Realismo mágico"
        ],
        "synopsis": "Totó es un bondadoso huérfano que vive, igual que otros muchos desharrapados, en un mísero barrio de chabolas en las afueras de Milán. Cuando en los terrenos donde viven se descubre petróleo, Totó, tan ingenuo como bienintencionado, decide enfrentarse al poderoso señor Mobbi, el dueño del suelo. Aunque contiene elementos fantásticos, constituye con \"Ladrón de bicicletas\" y \"Umberto D.\" la gran trilogía neorrealista de De Sica.",
        "screenings": []
    },
    {
        "id": "distant-voices-still-lives-1988",
        "title": "Distant Voices, Still Lives (Voces distantes)",
        "originalTitle": "Distant Voices, Still Lives",
        "poster": "images/distant-voices-still-lives-1988.jpg",
        "director": "Terence Davies",
        "cast": [
            "Freda Dowie",
            "Pete Postlethwaite",
            "Angela Walsh",
            "Dean Williams",
            "Lorraine Ashbourne",
            "Andrew Schofield"
        ],
        "year": 1988,
        "duration": 85,
        "country": "Reino Unido",
        "genres": [
            "Drama",
            "Años 40",
            "Familia",
            "Drama social"
        ],
        "synopsis": "La acción se desarrolla en Liverpool en el seno de una famila obrera. El padre ha muerto y, delante del ataúd, su esposa y sus hijos empiezan a recordar el pasado. Reviven anécdotas insignificantes, pequeñas alegrías, episodios dolorosos.",
        "screenings": []
    },
    {
        "id": "cemetery-of-splendour-2015",
        "title": "Cemetery of Splendour",
        "originalTitle": "Rak ti Khon Kaen",
        "poster": "images/cemetery-of-splendour-2015.jpg",
        "director": "Apichatpong Weerasethakul",
        "cast": [
            "Jenjira Jansuda",
            "Banlop Lomnoi",
            "Petcharat Chaiburi",
            "Tawatchai Buawat",
            "Jarinpattra Rueangram",
            "Sakda Kaewbuadee",
            "Sujittraporn Wongsrikeaw",
            "Bhattaratorn Senkraigul",
            "Pongsadhorn Lertsukon",
            "Sasipim Piwansenee",
            "Apinya Unphanlam"
        ],
        "year": 2015,
        "duration": 122,
        "country": "Tailandia",
        "genres": [
            "Drama",
            "Fantástico",
            "Surrealismo",
            "Medicina"
        ],
        "synopsis": "Una solitaria ama de casa de mediana edad atiende a un soldado con la enfermedad del sueño, cayendo en alucinaciones que desencadenan en sueños extraños, fantasmas y romances.",
        "screenings": []
    },
    {
        "id": "tren-de-sombras-1997",
        "title": "Tren de sombras",
        "originalTitle": "Tren de sombras",
        "poster": "images/tren-de-sombras-1997.jpg",
        "director": "José Luis Guerín",
        "cast": [
            "Anne Céline Auche",
            "Juliette Gautier",
            "Ivon Orvain",
            "Marc Montserrat",
            "Jessica Andrieu"
        ],
        "year": 1997,
        "duration": 88,
        "country": "España",
        "genres": [
            "Drama",
            "Intriga",
            "Cine experimental",
            "Secuestros / Desapariciones",
            "Familia"
        ],
        "synopsis": "En la madrugada del 8 de noviembre de 1930, el abogado parisino Fleury salía en busca de la luz adecuada para completar una filmación paisajística en torno al lago Le Thuit. Ese mismo día, el abogado fallece en extrañas circunstancias.",
        "screenings": []
    },
    {
        "id": "cold-war-2018",
        "title": "Cold War",
        "originalTitle": "Zimna wojna",
        "poster": "images/cold-war-2018.jpg",
        "director": "Paweł Pawlikowski",
        "cast": [
            "Joanna Kulig",
            "Tomasz Kot",
            "Agata Kulesza",
            "Borys Szyc",
            "Cédric Kahn",
            "Jeanne Balibar",
            "Adam Woronowicz",
            "Adam Ferency",
            "Adam Szyszkowski",
            "Drazen Sivak",
            "Slavko Sobin",
            "Aloïse Sauvage",
            "Davina Reeves",
            "Aleksandra Yermak",
            "Martin Budny",
            "Vergil J. Smith"
        ],
        "year": 2018,
        "duration": 88,
        "country": "Polonia, Reino Unido, Francia",
        "genres": [
            "Romance",
            "Drama",
            "Drama romántico",
            "Años 50",
            "Años 60",
            "Guerra Fría",
            "Música",
            "Baile"
        ],
        "synopsis": "Con la Guerra Fría como telón de fondo, “Cold War” presenta una apasionada historia de amor entre dos personas de diferente origen y temperamento que son totalmente incompatibles, pero cuyo destino les condena a estar juntos.",
        "screenings": []
    },
    {
        "id": "el-tren-fluvial-2026",
        "title": "El tren fluvial",
        "originalTitle": "El tren fluvial",
        "poster": "images/el-tren-fluvial-2026.jpg",
        "director": "Lorenzo Ferro, Lucas A. Vignale",
        "cast": [
            "Milo Barría",
            "Rita Pauls",
            "Mariano Barria",
            "Fabian Casas",
            "Lucrecia Pazos",
            "Pehuén Pedre"
        ],
        "year": 2026,
        "duration": 75,
        "country": "Argentina",
        "genres": [
            "Drama",
            "Infancia",
            "Vida rural"
        ],
        "synopsis": "Milo, de 9 años, vive en un pueblo remoto de Argentina, donde entrena como bailarín de malambo. Sin embargo, sus verdaderos sueños están en otra parte: anhela viajar en tren y explorar Buenos Aires, una ciudad que solo ha visto en las películas. Para liberarse de su pequeño mundo, deberá emprender un nuevo viaje.",
        "screenings": []
    },
    {
        "id": "luna-de-papel-paper-moon-1973",
        "title": "Luna de papel (Paper Moon)",
        "originalTitle": "Paper Moon",
        "poster": "images/luna-de-papel-paper-moon-1973.jpg",
        "director": "Peter Bogdanovich, Polly Platt",
        "cast": [
            "Ryan O'Neal",
            "Tatum O'Neal",
            "Madeline Kahn",
            "John Hillerman",
            "P.J. Johnson",
            "Jessie Lee Fulton",
            "James N. Harrell",
            "Lila Waterston"
        ],
        "year": 1973,
        "duration": 102,
        "country": "Estados Unidos",
        "genres": [
            "Comedia",
            "Drama",
            "Comedia dramática",
            "Road Movie",
            "Años 30",
            "Gran Depresión"
        ],
        "synopsis": "Estados Unidos, años 30. Durante la época de la Gran Depresión y la Ley Seca, un estafador de poca monta que intenta vender biblias a las viudas, se hace cargo a regañadientes del cuidado de la hija de una antigua amante. Una comedia dramática divertida y conmovedora.",
        "screenings": []
    },
    {
        "id": "la-libertad-doble-2026",
        "title": "La libertad doble",
        "originalTitle": "La libertad doble",
        "poster": "images/la-libertad-doble-2026.jpg",
        "director": "Lisandro Alonso",
        "cast": [
            "Misael Saavedra",
            "Catalina Saavedra"
        ],
        "year": 2026,
        "duration": 100,
        "country": "Chile, Argentina, Luxemburgo, Alemania, Reino Unido",
        "genres": [
            "Drama",
            "Vida rural",
            "Familia",
            "Trabajo/empleo"
        ],
        "synopsis": "Misael trabaja solo. Armado con su hacha, tala árboles en el bosque, acompañado de su perro. Una responsabilidad inesperada trastoca su vida, y el ritmo de sus días se va disolviendo poco a poco en una naturaleza salvaje donde la razón humana ya no tiene sentido.",
        "screenings": []
    },
    {
        "id": "hester-street-1975",
        "title": "Hester Street",
        "originalTitle": "Hester Street",
        "poster": "images/hester-street-1975.jpg",
        "director": "Joan Micklin Silver",
        "cast": [
            "Steven Keats",
            "Carol Kane",
            "Mel Howard",
            "Dorrie Kavanaugh",
            "Doris Roberts",
            "Stephen Strimpell",
            "Lauren Frost",
            "Paul Freedman",
            "Martin Garner",
            "Leib Lensky",
            "Zane Lasky",
            "Zvee Scooler",
            "Eda Reiss Merin",
            "Robert Lesser",
            "Joanna Merlin",
            "Claudia Silver",
            "Lin Shaye"
        ],
        "year": 1975,
        "duration": 90,
        "country": "Estados Unidos",
        "genres": [
            "Drama",
            "Inmigración",
            "Siglo XIX"
        ],
        "synopsis": "Drama de época sobre los inmigrantes judíos que llegaron a América a finales de 1800.",
        "screenings": []
    },
    {
        "id": "screening-lav-36-no-vi-que-se-movieran-los-petalos-1975-2025",
        "title": "Screening LAV #36. No vi que se movieran los pétalos",
        "originalTitle": "Screening LAV #36. No vi que se movieran los pétalos",
        "poster": "images/screening-lav-36-no-vi-que-se-movieran-los-petalos-1975-2025.jpg",
        "director": "Els Van Riel, Chris Gallagher, Kurt Kren, Paolo Gioli",
        "cast": [],
        "year": "1975-2025",
        "duration": 57,
        "country": "",
        "genres": [
            "Cine experimental",
            "Cortometraje"
        ],
        "synopsis": "Sesión de cine experimental en 16 mm comisariada por Sofía Gil de Biedma y Alicia del Real (organizada por Master LAV y Círculo de Bellas Artes) compuesta por cuatro obras:\n\n- Elliptic (Els Van Riel, 2025, 30 min [16 mm])\n\n- Seeing the Rain (Chris Gallagher, 1981, 10 min [16 mm])\n\n- 31/75 Asyl (Kurt Kren, 1975, 8 min 26 s [16 mm])\n\n- Natura obscura (Paolo Gioli, 2003-2013, 8 min 10 s [16 mm])",
        "screenings": []
    },
    {
        "id": "el-septimo-cielo-1927",
        "title": "El séptimo cielo",
        "originalTitle": "Seventh Heaven (7th Heaven)",
        "poster": "images/el-septimo-cielo-1927.jpg",
        "director": "Frank Borzage",
        "cast": [
            "Janet Gaynor",
            "Charles Farrell",
            "Gladys Brockwell",
            "David Butler",
            "Ben Bard",
            "Albert Gran",
            "Marie Mosquini",
            "George E. Stone",
            "Brandon Hurst",
            "Lillian West"
        ],
        "year": 1927,
        "duration": 118,
        "country": "Estados Unidos",
        "genres": [
            "Drama",
            "Romance",
            "Bélico",
            "Melodrama",
            "Cine mudo"
        ],
        "synopsis": "Chico (Charles Farrell) es un joven que trabaja en la limpieza de las alcantarillas de Paris. Diane (Janet Gaynor) es una chica muy desgraciada que es víctima de los abusos de su atrabiliaria hermana mayor. Un día, mientras ésta la golpea, Chico la rescata y se la lleva a vivir con él a su buhardilla, en el séptimo piso de un edificio de Montmartre.",
        "screenings": []
    },
    {
        "id": "ensayo-final-para-utopia-2012",
        "title": "Ensayo final para utopía",
        "originalTitle": "Dress Rehearsal for Utopia (Ensayo final para utopía)",
        "poster": "images/ensayo-final-para-utopia-2012.jpg",
        "director": "Andrés Duque",
        "cast": [
            "Silvio Duque",
            "David de Carlos",
            "Geronimo Gil",
            "Saidano Victrino",
            "Alberto Fernando",
            "Wilson de Margarida",
            "Arcelia Maria",
            "Fatima Salvador",
            "Nelson Domingo",
            "Felix Duque",
            "Ana Duque"
        ],
        "year": 2012,
        "duration": 75,
        "country": "España",
        "genres": [
            "Documental",
            "Cine experimental"
        ],
        "synopsis": "Empieza con un viaje del propio Andrés Duque a Mozambique buscando viejas películas producidas en el país; sin embargo, extrañas premoniciones comienzan a abrumarle.",
        "screenings": []
    },
    {
        "id": "primavera-2025",
        "title": "Primavera",
        "originalTitle": "Primavera",
        "poster": "images/primavera-2025.jpg",
        "director": "Damiano Michieletto",
        "cast": [
            "Tecla Insolia",
            "Michele Riondino",
            "Andrea Pennacchi",
            "Fabrizia Sacchi",
            "Valentina Bellè",
            "Stefano Accorsi",
            "Miko Jarry"
        ],
        "year": 2025,
        "duration": 110,
        "country": "Italia, Francia",
        "genres": [
            "Drama",
            "Siglo XVIII",
            "Música"
        ],
        "synopsis": "Venecia, siglo XVIII. Cecilia es una virtuosa del violín de 20 años que permanece confinada en el orfanato Pietà. Su única escapatoria parece ser el matrimonio. Sin embargo, su vida cambia cuando Antonio Vivaldi, un compositor brillante y ambicioso, llega como nuevo profesor de violín. Bajo su tutela y a través de su música, Cecilia encuentra la fuerza para desafiar el destino que antes parecía inevitable.",
        "screenings": []
    },
    {
        "id": "the-doom-generation-1995",
        "title": "The Doom Generation",
        "originalTitle": "The Doom Generation",
        "poster": "images/the-doom-generation-1995.jpg",
        "director": "Gregg Araki",
        "cast": [
            "James Duval",
            "Rose McGowan",
            "Johnathon Schaech",
            "Cress Williams",
            "Nicky Katt",
            "Parker Posey",
            "Margaret Cho",
            "Perry Farrell"
        ],
        "year": 1995,
        "duration": 85,
        "country": "Estados Unidos, Francia",
        "genres": [
            "Comedia",
            "Acción",
            "Drama",
            "Road Movie",
            "Crimen",
            "Película de culto",
            "Cine independiente USA"
        ],
        "synopsis": "Amy Blue (Rose McGowan), Jordan White (James Duval), y Xavier Red (Johnathon Schaech) son un trío de jóvenes embarcados en una espiral de sexo y crímenes que acaba teniendo incluso cobertura televisiva. Un film independiente con semejanzas a \"Natural Born Killers\" de Oliver Stone, y autoproclamado por su director Araki como una «película criminal heterosexual». Dada sus profusas dosis de sexo y violencia, obtuvo una escasa distribución en todo el mundo.",
        "screenings": []
    },
    {
        "id": "el-dia-de-la-bestia-1995",
        "title": "El día de la bestia",
        "originalTitle": "El día de la bestia",
        "poster": "images/el-dia-de-la-bestia-1995.jpg",
        "director": "Álex de la Iglesia",
        "cast": [
            "Álex Angulo",
            "Santiago Segura",
            "Armando de Razza",
            "María Grazia Cucinotta",
            "Terele Pávez",
            "Nathalie Seseña",
            "Jaime Blanch",
            "El Gran Wyoming",
            "Enrique Villén",
            "Def Con Dos"
        ],
        "year": 1995,
        "duration": 103,
        "country": "España",
        "genres": [
            "Comedia",
            "Fantástico",
            "Terror",
            "Comedia de terror",
            "Navidad",
            "Satanismo",
            "Película de culto"
        ],
        "synopsis": "Un sacerdote cree haber descifrado el mensaje secreto del Apocalipsis según San Juan: el Anticristo nacerá el 25 de diciembre de 1995 en Madrid. Para impedir el nacimiento del hijo de Satanás, el cura se alía con José María, un joven aficionado al death metal. Ambos intentan averiguar en qué parte de Madrid tendrá lugar el apocalíptico acontecimiento. Con la ayuda del profesor Cavan, presentador de un programa de televisión de carácter esotérico y sobrenatural, el cura y José Mari invocan al diablo en una extraña ceremonia.",
        "screenings": [
            {
                "cinema": "Cines Renoir",
                "date": "2026-12-17",
                "time": "20:00"
            }
        ]
    },
    {
        "id": "placido-1961",
        "title": "Plácido",
        "originalTitle": "Plácido",
        "poster": "images/placido-1961.jpg",
        "director": "Luis García Berlanga",
        "cast": [
            "Cassen",
            "José Luis López Vázquez",
            "Elvira Quintillá",
            "Manuel Alexandre",
            "Amelia de la Torre",
            "Julia Caba Alba",
            "Amparo Soler Leal",
            "Agustín González",
            "Antonio Ferrandis",
            "Luis Ciges"
        ],
        "year": 1961,
        "duration": 85,
        "country": "España",
        "genres": [
            "Comedia",
            "Pobreza",
            "Navidad",
            "Sátira"
        ],
        "synopsis": "En una pequeña ciudad provinciana, a unas burguesas ociosas se les ocurre la idea de organizar una campaña navideña cuyo lema es: \"Siente a un pobre a su mesa\". Se trata de que los más necesitados compartan la cena de Nochebuena con familias acomodadas y disfruten del calor y el afecto que no tienen. Plácido ha sido contratado para participar con su motocarro en la cabalgata, pero surge un problema que le impide centrarse en su trabajo: ese mismo día vence la primera letra del vehículo, que es su único medio de vida.",
        "screenings": [
            {
                "cinema": "Cines Renoir",
                "date": "2026-12-22",
                "time": "20:00"
            },
            {
                "cinema": "Cine Doré",
                "date": "2026-12-23",
                "time": "20:30"
            }
        ]
    },
    {
        "id": "intocable-2011",
        "title": "Intocable",
        "originalTitle": "Intouchables",
        "poster": "images/intocable-2011.jpg",
        "director": "Olivier Nakache, Éric Toledano",
        "cast": [
            "François Cluzet",
            "Omar Sy",
            "Anne Le Ny",
            "Audrey Fleurot",
            "Clotilde Mollet",
            "Joséphine de Meaux",
            "Alba Gaïa Bellugi",
            "Cyril Mendy",
            "Christian Ameri",
            "Marie-Laure Descoureaux",
            "Grégoire Oestermann"
        ],
        "year": 2011,
        "duration": 112,
        "country": "Francia",
        "genres": [
            "Comedia",
            "Drama",
            "Comedia dramática",
            "Discapacidad",
            "Amistad",
            "Basado en hechos reales"
        ],
        "synopsis": "Philippe, un aristócrata millonario que se ha quedado tetrapléjico a causa de un accidente de parapente, contrata como cuidador a domicilio a Driss, un inmigrante de un barrio marginal recién salido de la cárcel. Aunque, a primera vista, no parece la persona más indicada, los dos acaban logrando que convivan Vivaldi y Earth Wind and Fire, la elocuencia y la hilaridad, los trajes de etiqueta y el chándal. Dos mundos enfrentados que, poco a poco, congenian hasta forjar una amistad tan disparatada, divertida y sólida como inesperada, una relación única en su especie de la que saltan chispas.",
        "screenings": [
            {
                "cinema": "Cines Renoir",
                "date": "2026-12-29",
                "time": "20:00"
            }
        ]
    },
    {
        "id": "nebraska-2013",
        "title": "Nebraska",
        "originalTitle": "Nebraska",
        "poster": "images/nebraska-2013.jpg",
        "director": "Alexander Payne",
        "cast": [
            "Bruce Dern",
            "Will Forte",
            "June Squibb",
            "Stacy Keach",
            "Bob Odenkirk"
        ],
        "year": 2013,
        "duration": 115,
        "country": "Estados Unidos",
        "genres": [
            "Drama",
            "Comedia",
            "Road Movie",
            "Vejez / Madurez",
            "Familia",
            "Comedia dramática",
            "Vida rural (Norteamérica)"
        ],
        "synopsis": "A Woody Grant, un anciano con síntomas de demencia, le comunican por correo que ha ganado un premio. Cree que se ha hecho rico y obliga a su receloso hijo David a emprender un viaje para ir a cobrarlo. Poco a poco, la relación entre ambos, rota durante años por el alcoholismo de Woody, tomará un cariz distinto para sorpresa de la madre y del triunfador hermano de David.",
        "screenings": []
    },
    {
        "id": "rocco-y-sus-hermanos-1960",
        "title": "Rocco y sus hermanos",
        "originalTitle": "Rocco e i suoi fratelli",
        "poster": "images/rocco-y-sus-hermanos-1960.jpg",
        "director": "Luchino Visconti",
        "cast": [
            "Alain Delon",
            "Renato Salvatori",
            "Annie Girardot",
            "Katina Paxinou",
            "Claudia Cardinale",
            "Spiros Focás",
            "Max Cartier",
            "Rocco Vidolazzi",
            "Roger Hanin",
            "Paolo Stoppa"
        ],
        "year": 1960,
        "duration": 177,
        "country": "Italia, Francia",
        "genres": [
            "Drama",
            "Melodrama",
            "Neorrealismo",
            "Pobreza",
            "Familia",
            "Boxeo",
            "Película de culto"
        ],
        "synopsis": "Rosaria y sus cuatro hijos (Simone, Rocco, Ciro y Luca) abandonan su tierra natal, Lucania (la actual Basilicata), para emigrar a Milán en busca de trabajo y oportunidades que les permitan mejorar sus condiciones de vida. Allí encuentran a Vincenzo, el hermano mayor, que trabaja de albañil pero que está relacionado con el mundo del boxeo.",
        "screenings": []
    },
    {
        "id": "atrapado-en-el-tiempo-1993",
        "title": "Atrapado en el tiempo",
        "originalTitle": "Groundhog Day",
        "poster": "images/atrapado-en-el-tiempo-1993.jpg",
        "director": "Harold Ramis",
        "cast": [
            "Bill Murray",
            "Andie MacDowell",
            "Chris Elliott",
            "Stephen Tobolowsky",
            "Brian Doyle-Murray",
            "Rick Ducommun",
            "Marita Geraghty",
            "Harold Ramis"
        ],
        "year": 1993,
        "duration": 101,
        "country": "Estados Unidos",
        "genres": [
            "Comedia",
            "Fantástico",
            "Romance",
            "Comedia romántica",
            "Bucles temporales",
            "Vida rural (Norteamérica)",
            "Película de culto"
        ],
        "synopsis": "Phil, el hombre del tiempo de una cadena de televisión, va un año más a Punxstawnwey, a cubrir la información del festival del Día de la Marmota. En el viaje de regreso, Phil y su equipo se ven sorprendidos por una tormenta que los obliga a regresar a la pequeña ciudad. A la mañana siguiente, al despertarse, comprueba atónito que comienza otra vez el Día de la Marmota.",
        "screenings": []
    },
    {
        "id": "la-dama-de-shanghai-1947",
        "title": "La dama de Shanghái",
        "originalTitle": "The Lady from Shanghai",
        "poster": "images/la-dama-de-shanghai-1947.jpg",
        "director": "Orson Welles",
        "cast": [
            "Rita Hayworth",
            "Orson Welles",
            "Everett Sloane",
            "Glenn Anders",
            "Ted de Corsia",
            "Erskine Sanford",
            "Gus Schilling"
        ],
        "year": 1947,
        "duration": 88,
        "country": "Estados Unidos",
        "genres": [
            "Cine negro",
            "Intriga"
        ],
        "synopsis": "Michael O'Hara (Orson Welles), un marinero irlandés, entra a trabajar en un yate a las órdenes de un inválido casado con una mujer fatal (Rita Hayworth) y queda atrapado en una maraña de intrigas y asesinatos.",
        "screenings": []
    },
    {
        "id": "jamon-jamon-1992",
        "title": "Jamón, jamón",
        "originalTitle": "Jamón, jamón",
        "poster": "images/jamon-jamon-1992.jpg",
        "director": "Bigas Luna",
        "cast": [
            "Javier Bardem",
            "Penélope Cruz",
            "Jordi Mollà",
            "Stefania Sandrelli",
            "Anna Galiena",
            "Juan Diego",
            "Armando del Río"
        ],
        "year": 1992,
        "duration": 95,
        "country": "España",
        "genres": [
            "Comedia",
            "Drama",
            "Romance",
            "Vida rural",
            "Melodrama"
        ],
        "synopsis": "José Luis es el hijo de un acaudalado matrimonio que posee una fábrica de ropa interior masculina, en la que trabaja su novia Silvia. Cuando ella se queda embarazada, él promete casarse con ella a pesar de la oposición de sus padres. Con el fin de frustrar esa boda no deseada, la madre decide contratar a un joven aspirante a torero para que seduzca a la joven.",
        "screenings": []
    },
    {
        "id": "kiro-2026",
        "title": "Kiro",
        "originalTitle": "Kiro",
        "poster": "images/kiro-2026.jpg",
        "director": "María Yáñez",
        "cast": [
            "Ana Kiro",
            "Brigitte Vasallo",
            "Nuno Pico",
            "Ses",
            "Xosé Manuel Pereiro"
        ],
        "year": 2026,
        "duration": 92,
        "country": "España",
        "genres": [
            "Documental",
            "Biográfico",
            "Documental sobre música"
        ],
        "synopsis": "Ana Kiro forjó su estatus de diva popular durante los años 80 y 90 recorriendo verbenas por toda Galicia, vendiendo cientos de miles de discos y casetes y actuando ante miles de personas en Europa y Latinoamérica. KIRO es una celebración de su figura y de su especial relación con el público. Una película sobre el poder emocional de la «canción ligera» en una cultura minorizada y marcada por la emigración.",
        "screenings": []
    },
    {
        "id": "crispr-la-secuencia-de-la-vida-2026",
        "title": "CRISPR: La secuencia de la vida",
        "originalTitle": "CRISPR: La secuencia de la vida",
        "poster": "images/crispr-la-secuencia-de-la-vida-2026.jpg",
        "director": "Paloma Peñarrubia, Pablo Macías",
        "cast": [],
        "year": 2026,
        "duration": 74,
        "country": "España",
        "genres": [
            "Documental",
            "Documental sobre música"
        ],
        "synopsis": "¿Puede la música ser creada a partir del ADN? CRISPR: La secuencia de la vida es un viaje a través del conocimiento, la ciencia y las artes en la cultura europea contemporánea. La película sigue a la compositora andaluza Paloma Peñarrubia y al colectivo de arte digital BROMO en un proyecto de creación y divulgación científica inspirado en CRISPR, la innovadora herramienta de edición genética. A través de la experimentación artística y de conversaciones con científicos de reconocido prestigio, el documental explora las aplicaciones de esta tecnología y los desafíos éticos que plantea.",
        "screenings": []
    },
    {
        "id": "13-alfileres-2026",
        "title": "13 alfileres",
        "originalTitle": "13 Alfinetes",
        "poster": "images/13-alfileres-2026.jpg",
        "director": "João Pedro Rodrigues, João Rui Guerra da Mata",
        "cast": [
            "Fernando Santos",
            "Alexander David",
            "Cláudia Jardim",
            "João Pedro Mamede",
            "Paulo Guilherme",
            "Diogo Nogueira"
        ],
        "year": 2026,
        "duration": 60,
        "country": "Portugal, España",
        "genres": [
            "Comedia",
            "Religión"
        ],
        "synopsis": "En la ermita madrileña de San Antonio de la Florida, las jóvenes sumergían trece alfileres en agua bendita para adivinar cuántos pretendientes tendrían en el futuro. Desde la Lisboa medieval hasta las fiestas del Madrid actual, pasando por los frescos de Goya, 13 alfileres revive un milagro atribuido al santo para jugar con la fe y el deseo.",
        "screenings": []
    },
    {
        "id": "we-are-fugazi-from-washington-dc-2023",
        "title": "We Are Fugazi from Washington, D.C.",
        "originalTitle": "We Are Fugazi from Washington, D.C.",
        "poster": "images/we-are-fugazi-from-washington-dc-2023.jpg",
        "director": "Joe Gross, Jeff Krulik, Joseph Pattisall",
        "cast": [],
        "year": 2023,
        "duration": 96,
        "country": "Estados Unidos",
        "genres": [
            "Documental"
        ],
        "synopsis": "La película está compuesta por las grabaciones realizadas y aportadas por el público de la última actuación en directo de Fugazi, el 4 de noviembre de 2002 en The Forum de Londres, junto con material de archivo poco habitual de la banda, seleccionado por Joe Gross, Joseph Pattisall y Jeff Krulik. La película rinde homenaje a la extraordinaria fuerza de Fugazi como banda en directo: para que sus antiguos seguidores puedan recordarla y para que una nueva generación descubra lo que se perdió.",
        "screenings": []
    },
    {
        "id": "piel-de-asno-1970",
        "title": "Piel de asno",
        "originalTitle": "Peau d'âne",
        "poster": "images/piel-de-asno-1970.jpg",
        "director": "Jacques Demy",
        "cast": [
            "Catherine Deneuve",
            "Jean Marais",
            "Jacques Perrin",
            "Micheline Presle",
            "Delphine Seyrig",
            "Fernand Ledoux",
            "Henri Crémieux",
            "Sacha Pitoëff"
        ],
        "year": 1970,
        "duration": 90,
        "country": "Francia",
        "genres": [
            "Fantástico",
            "Musical",
            "Romance"
        ],
        "synopsis": "En su lecho de muerte, la Reina hace prometer al Rey que no volverá a casarse hasta que no encuentre a una mujer que la supere en bondad y belleza. Años después, el Rey se da cuenta de que la sustituta perfecta de su esposa es su propia hija. El Hada de las Lilas, la madrina de la joven princesa, le aconseja que pida a su padre, como regalo, unos vestidos maravillosos, aparentemente imposibles de confeccionar. Pero como el Rey consigue los vestidos, la princesa le pide que le regale una capa hecha con la piel del asno banquero, principal fuente de riqueza del Reino.",
        "screenings": [
            {
                "cinema": "La Casa Encendida",
                "date": "2026-12-30",
                "time": "12:00",
                "version": "VE"
            },
            {
                "cinema": "La Casa Encendida",
                "date": "2026-12-30",
                "time": "17:30",
                "version": "VE"
            }
        ]
    },
    {
        "id": "sanguine-2026",
        "title": "Sanguine",
        "originalTitle": "Sanguine",
        "poster": "images/sanguine-2026.jpg",
        "director": "Marion Le Corroller",
        "cast": [
            "Mara Taquin",
            "Karin Viard",
            "Kim Higelin",
            "Sami Outalbali",
            "Stefan Crepon",
            "Sonia Faidi"
        ],
        "year": 2026,
        "duration": 101,
        "country": "Francia",
        "genres": [
            "Terror",
            "Ciencia ficción",
            "Body Horror",
            "Pandemias",
            "Medicina"
        ],
        "synopsis": "Margot, una brillante pero insegura estudiante de medicina, lucha por sobrevivir al ritmo frenético de sus prácticas en urgencias. Sin embargo, el agotamiento no es su mayor problema: una oleada de pacientes jóvenes ingresa con síntomas inexplicables que desafían toda lógica clínica. A medida que la frontera entre su diagnóstico y su propia realidad se desdibuja, Margot descubre con horror que su cuerpo está empezando a replicar la misma y misteriosa patología que intenta curar.",
        "screenings": []
    },
    {
        "id": "siendo-heumann-2026",
        "title": "Siendo Heumann",
        "originalTitle": "Being Heumann",
        "poster": "images/siendo-heumann-2026.jpg",
        "director": "Siân Heder",
        "cast": [
            "Ruth Madeley",
            "Mark Ruffalo",
            "Dylan O'Brien",
            "Madeline Delp",
            "Rob Delaney",
            "David Hewlett",
            "Daniel Durant",
            "Ray Fisher",
            "Roberta Colindrez"
        ],
        "year": 2026,
        "duration": 127,
        "country": "Estados Unidos",
        "genres": [
            "Drama",
            "Biográfico",
            "Discapacidad",
            "Basado en hechos reales",
            "Años 70"
        ],
        "synopsis": "No atendían las llamadas de Judy Heumann, así que ella ocupó su edificio. En 1977, una joven con discapacidad y una combativa alianza de personas al margen del sistema deciden que ya han tenido suficiente. Lo que comienza como un acto impulsivo se convierte en la ocupación de un edificio federal más larga de la historia de Estados Unidos: cientos de personas toman las oficinas gubernamentales y se niegan a abandonarlas hasta que el burócrata que bloquea sus reivindicaciones actúe.",
        "screenings": []
    },
    {
        "id": "maria-vitoria-2025",
        "title": "María Vitória",
        "originalTitle": "Maria Vitória",
        "poster": "images/maria-vitoria-2025.jpg",
        "director": "Mário Patrocínio",
        "cast": [
            "Mariana Cardoso",
            "Miguel Borges",
            "Miguel Nunes",
            "Ana Cristina Oliveira",
            "Bárbara Albuquerque"
        ],
        "year": 2025,
        "duration": 114,
        "country": "Portugal",
        "genres": [
            "Drama",
            "Deporte",
            "Fútbol",
            "Familia"
        ],
        "synopsis": "María Vitória vive en una aldea remota de las montañas portuguesas y juega al fútbol en el equipo juvenil masculino local. Decidida a convertirse en futbolista profesional, dedica todo su tiempo libre a entrenar intensamente con su padre, Nacho. La rutina de ambos se ve alterada por el inesperado regreso de Bruno, el hermano mayor, que se marchó hace muchos años tras un trágico incendio en el que perdieron a su madre. Mientras se prepara para el partido más importante de su vida, María empieza a cuestionar la autoridad de su padre y el peso que rige su existencia. Poco a poco, busca una forma de liberarse, comprender cuáles son sus verdaderos deseos y tomar las riendas de su futuro, lejos de las sombras del pasado.",
        "screenings": []
    },
    {
        "id": "elsinore-2026",
        "title": "Elsinore",
        "originalTitle": "Elsinore",
        "poster": "images/elsinore-2026.jpg",
        "director": "Simon Stone",
        "cast": [
            "Andrew Scott",
            "Olivia Colman",
            "Johnny Flynn",
            "Billie Piper",
            "Luke Thompson",
            "Juliet Stevenson",
            "Peter Mullan",
            "Adeel Akhtar",
            "Joe Locke"
        ],
        "year": 2026,
        "duration": 111,
        "country": "Reino Unido, Estados Unidos, Italia",
        "genres": [
            "Drama",
            "Basado en hechos reales",
            "Cine dentro del cine",
            "Biográfico",
            "Años 80",
            "Teatro",
            "SIDA"
        ],
        "synopsis": "La emocionante historia real de Ian Charleson, un actor extraordinario que convirtió el mayor desafío de su vida en su mayor triunfo. Enfrentándose a su propia mortalidad con lucidez, humor y entereza, Charleson ofrece una interpretación valiente e inolvidable que acabará convirtiéndose en una fuente de consuelo e inspiración para quienes le rodean. Ambientada en 1989, la película narra cómo Charleson acepta interpretar a Hamlet en la producción dirigida por Richard Eyre. Conocido internacionalmente por su papel de Eric Liddell en ‘Carros de fuego’, el actor afronta el reto de preparar uno de los grandes personajes de Shakespeare mientras su tiempo se agota trágicamente.",
        "screenings": []
    },
    {
        "id": "esta-isla-2025",
        "title": "Esta isla",
        "originalTitle": "Esta isla",
        "poster": "images/esta-isla-2025.jpg",
        "director": "Cristian Carretero, Lorraine Jones Molina",
        "cast": [
            "Zion Ortiz",
            "Fabiola Brown",
            "Xavier Morales",
            "Georgina Borri",
            "Audicio Robles",
            "Teófilo Torres"
        ],
        "year": 2025,
        "duration": 114,
        "country": "Puerto Rico",
        "genres": [
            "Drama",
            "Acción",
            "Thriller"
        ],
        "synopsis": "Bebo, un adolescente de un pueblo costero de Puerto Rico, vive con su hermano mayor en un complejo de vivienda pública. La pesca es su principal medio de sustento, pero la necesidad los lleva a involucrarse en negocios ilegales que prometen dinero fácil. Cuando la jugada sale mal y corre la sangre, Bebo huye con su novia Lola, una joven adinerada que busca escapar de su propia y problemática realidad. La travesía hacia el interior laberíntico y montañoso de la isla les ofrece tanto refugio como amenaza. Mientras sicarios acechan, Bebo tendrá que enfrentar las consecuencias de sus decisiones y preguntarse si existe la redención… o si el mar es la última respuesta.",
        "screenings": []
    },
    {
        "id": "las-buenas-companias-2023",
        "title": "Las buenas compañías",
        "originalTitle": "Las buenas compañías",
        "poster": "images/las-buenas-companias-2023.jpg",
        "director": "Sílvia Munt",
        "cast": [
            "Alícia Falcó",
            "Elena Tarrats",
            "Itziar Ituño",
            "Ainhoa Santamaría",
            "María Cerezuela",
            "Nagore Cenizo",
            "Iván Massagué",
            "Mikel Laskurain"
        ],
        "year": 2023,
        "duration": 95,
        "country": "España, Francia",
        "genres": [
            "Drama",
            "Adolescencia",
            "Feminismo",
            "Años 70",
            "Basado en hechos reales",
            "Homosexualidad"
        ],
        "synopsis": "Verano de 1977. Bea tiene 16 años y se suma a los aires de cambio que recorren el país; colabora con un grupo de mujeres para visibilizar la causa feminista, así como para ayudarles a abortar en condiciones dignas. La rebeldía que siente en la sangre se mezclará con un sentimiento inesperado y que pondrá su vida patas arriba: se enamora de una chica algo mayor que ella y de buena familia. Lo que no sospecha es que esta enigmática chica, Miren, guarda un secreto que obligará a Bea a adentrarse sin tapujos en el doloroso mundo de los adultos.",
        "screenings": []
    },
    {
        "id": "bajo-el-mismo-sol-2025",
        "title": "Bajo el mismo sol",
        "originalTitle": "Bajo el mismo sol",
        "poster": "images/bajo-el-mismo-sol-2025.jpg",
        "director": "Ulises Porra Guardiola",
        "cast": [
            "David Castillo",
            "Valentina Shen Wu",
            "Jean Johnny",
            "Toni Regueiro",
            "Augustin Rousseau",
            "Víctor Ramírez",
            "Cecile van Welie",
            "Danny Radhames Vasquez Castillo"
        ],
        "year": 2025,
        "duration": 103,
        "country": "República Dominicana, España, Argentina",
        "genres": [
            "Drama",
            "Siglo XIX",
            "Colonialismo"
        ],
        "synopsis": "En 1819, Lázaro, un joven heredero español, Mei, una tejedora china, y Baptiste, un desertor del ejército haitiano luchan por encontrar su lugar y su humanidad en el tenso cruce de culturas del Caribe colonial, mientras se embarcan en la ambiciosa empresa de establecer una fábrica de seda en pleno corazón de la isla La Española.",
        "screenings": []
    },
    {
        "id": "un-cabo-suelto-2025",
        "title": "Un cabo suelto",
        "originalTitle": "Un cabo suelto",
        "poster": "images/un-cabo-suelto-2025.jpg",
        "director": "Daniel Hendler",
        "cast": [
            "Sergio Prina",
            "Pilar Gamboa",
            "César Troncoso",
            "Alberto \"Mandrake\" Wolf",
            "Néstor Guzzini",
            "Daniel Elías",
            "Fernando Amaral",
            "Ezequiel Díaz"
        ],
        "year": 2025,
        "duration": 95,
        "country": "Uruguay, Argentina, España",
        "genres": [
            "Comedia",
            "Thriller",
            "Romance",
            "Policíaco"
        ],
        "synopsis": "Santiago, un cabo de la policía argentina, cruza la frontera hacia Uruguay huyendo de otros agentes policiales que lo andan buscando. Valiéndose de su uniforme, va inspeccionando puestos de comida regional, probando lácteos y embutidos para sobrevivir, al tiempo que intenta pasar desapercibido entre los lugareños. Sin dinero ni hospedaje, pero con empatía y astucia, comienza a tramar una nueva vida, recibiendo la ayuda de personajes locales que va cruzando en el camino e, incluso, encuentra a quien cree puede ser el amor de su vida.",
        "screenings": []
    },
    {
        "id": "la-escopeta-nacional-1978",
        "title": "La escopeta nacional",
        "originalTitle": "La escopeta nacional",
        "poster": "images/la-escopeta-nacional-1978.jpg",
        "director": "Luis García Berlanga",
        "cast": [
            "José Sazatornil",
            "Luis Escobar",
            "Antonio Ferrandis",
            "José Luis López Vázquez",
            "Rafael Alonso",
            "Agustín González",
            "Mónica Randall",
            "Amparo Soler Leal",
            "Chus Lampreave",
            "Bárbara Rey"
        ],
        "year": 1978,
        "duration": 95,
        "country": "España",
        "genres": [
            "Comedia",
            "Caza",
            "Comedia negra"
        ],
        "synopsis": "Un fabricante catalán de porteros electrónicos viaja a Madrid, acompañado de su amante, para asistir a una cacería que él mismo ha organizado. Lo que pretende es relacionarse con gente de la alta sociedad española para promocionar su negocio. En la finca del marqués de Leguineche conoce a diversos personajes y vive multitud de situaciones tan absurdas como disparatadas.",
        "screenings": []
    },
    {
        "id": "el-pez-que-fuma-2025",
        "title": "El pez que fuma",
        "originalTitle": "El pez que fuma",
        "poster": "images/el-pez-que-fuma-2025.jpg",
        "director": "Luis Fernández",
        "cast": [
            "Fran Berenguer",
            "Mimí Lazo",
            "Jorge Reyes",
            "Rafael Romero",
            "Claudia Rojas",
            "Carlota Sosa",
            "Karina Velásquez"
        ],
        "year": 2025,
        "duration": 108,
        "country": "Venezuela, España",
        "genres": [
            "Drama",
            "Cine dentro del cine"
        ],
        "synopsis": "En 1976, una joven inicia su carrera de actriz en El Pez que Fuma. Las consecuencias de desnudarse en pantalla marcan su vida. Décadas después, regresa a la icónica película.\n\nAl embarcarse en la producción del remake, su vida personal comienza a replicar el triángulo amoroso que interpreta en la ficción. Más allá de la redención profesional que anhela, EL PEZ QUE FUMA volverá a cambiar su destino de forma inesperada.\n\nLa ficción dentro de la ficción. El pez que fuma, el más famoso burdel de la década del 70 en Venezuela es presidido por La Garza. Mujer poderosa que navega la violencia patriarcal, sabe que debe sustituir al «hombre fuerte» de turno ante su evidente decadencia, para preservar el orden y «la familia». La llegada de un joven extranjero le abre un camino inesperado: una pasión que promete ser la última de su vida.",
        "screenings": []
    },
    {
        "id": "ink-el-escandalo-es-noticia-2026",
        "title": "Ink. El escándalo es noticia",
        "originalTitle": "Ink",
        "poster": "images/ink-el-escandalo-es-noticia-2026.jpg",
        "director": "Danny Boyle",
        "cast": [
            "Jack O'Connell",
            "Guy Pearce",
            "Claire Foy",
            "Bertie Carvel",
            "Christopher Fulford",
            "Brian Gleeson",
            "Blake Harrison",
            "Jonathan Hyde",
            "Patrick Kennedy"
        ],
        "year": 2026,
        "duration": 116,
        "country": "Reino Unido, Francia, Estados Unidos",
        "genres": [
            "Drama",
            "Thriller",
            "Basado en hechos reales",
            "Periodismo",
            "Años 60",
            "Años 70"
        ],
        "synopsis": "Ink narra el rápido y gran ascenso de The Sun, cuando un joven Rupert Murdoch y el editor Larry Lamb reúnen a un heterogéneo equipo de periodistas y revolucionan para siempre el panorama informativo.",
        "screenings": [
            {
                "cinema": "Cines Embajadores",
                "date": "2026-12-22",
                "time": "20:10",
                "version": "Coloquio con Emilio Doménech - Embajadores Río"
            }
        ]
    },
    {
        "id": "obsession-2025",
        "title": "Obsession",
        "originalTitle": "Obsession",
        "poster": "images/obsession-2025.jpg",
        "director": "Curry Barker",
        "cast": [
            "Michael Johnston",
            "Inde Navarrette",
            "Cooper Tomlinson",
            "Megan Lawless",
            "Andy Richter",
            "Haley Fitzgerald",
            "Darin Toonder"
        ],
        "year": 2025,
        "duration": 108,
        "country": "Estados Unidos",
        "genres": [
            "Terror",
            "Thriller",
            "Romance",
            "Thriller psicológico",
            "Objeto maldito",
            "Sobrenatural",
            "Cine independiente USA"
        ],
        "synopsis": "Tras usar un misterioso objeto para conquistar a su amor platónico, un romántico empedernido verá cumplido su mayor anhelo…, pero no tardará en descubrir el oscuro y siniestro precio de algunos deseos.",
        "screenings": [
            {
                "cinema": "Academia de Cine",
                "date": "2026-12-11",
                "time": "19:00",
                "version": "Encuentro tras la proyección con Inde Navarrette, moderado por Juan Carlos Fresnadillo"
            }
        ]
    },
    {
        "id": "ana-y-los-lobos-1973",
        "title": "Ana y los lobos",
        "originalTitle": "Ana y los lobos",
        "poster": "images/ana-y-los-lobos-1973.jpg",
        "director": "Carlos Saura",
        "cast": [
            "Geraldine Chaplin",
            "Fernando Fernán Gómez",
            "José María Prada",
            "José Vivó",
            "Rafaela Aparicio",
            "Marisa Porcel",
            "Anny Quintas",
            "Charo Soriano"
        ],
        "year": 1973,
        "duration": 95,
        "country": "España",
        "genres": [
            "Drama",
            "Familia",
            "Melodrama"
        ],
        "synopsis": "José es autoritario, coleccionista de trajes militares, pobre de espíritu. Fernando, perseguidor incansable de la unión mística con Dios. Juan, escritor de cartas enloquecidamente eróticas. La madre añora antiguos esplendores. Las niñas que, entre juegos, encuentran muñecas enterradas y torturadas. Y en medio de esta atmósfera tan extraña e inquietante está Ana, la institutriz inglesa de 25 años que acaba de llegar a trabajar a la casa.",
        "screenings": [
            {
                "cinema": "Academia de Cine",
                "date": "2026-12-15",
                "time": "19:00",
                "version": "Encuentro tras la proyección con Inés París y Ángeles González-Sinde"
            }
        ]
    },
    {
        "id": "yves-saint-laurent-2014",
        "title": "Yves Saint Laurent",
        "originalTitle": "Yves Saint Laurent",
        "poster": "images/yves-saint-laurent-2014.jpg",
        "director": "Jalil Lespert",
        "cast": [
            "Pierre Niney",
            "Guillaume Gallienne",
            "Charlotte Le Bon",
            "Laura Smet",
            "Marie de Villepin",
            "Nikolai Kinski",
            "Ruben Alves",
            "Astrid Whettnall"
        ],
        "year": 2014,
        "duration": 106,
        "country": "Francia",
        "genres": [
            "Drama",
            "Biográfico",
            "Moda",
            "Homosexualidad",
            "Años 50",
            "Años 60",
            "Años 70"
        ],
        "synopsis": "París, 1957. Con apenas 21 años, Yves Saint-Laurent es llamado inesperadamente a supervisar la gran casa de la moda fundada por el recientemente fallecido Christian Dior. Todos los ojos se vuelven hacia este joven asistente cuando presenta su primera colección de alta costura para Dior.\n\nDurante el rompedor y exitoso desfile, Yves Saint-Laurent conoce a Pierre Bergé, quien no sólo se convertirá en su socio, sino también el gran amor de su vida. Tres años después, se crea la Empresa Yves Saint-Laurent, que de la noche a la mañana se convierte en una de las marcas mundiales más famosas de la moda y el lujo.\n\nPero plagado de dudas y demonios, Saint-Laurent acabará librando una amarga batalla consigo mismo y contra numerosos factores externos en su cruzada por darle la vuelta al inmovilista mundo de la moda y convertirse en uno de los mayores iconos del siglo XX.",
        "screenings": [
            {
                "cinema": "Academia de Cine",
                "date": "2026-12-16",
                "time": "19:00",
                "version": "Encuentro con Miguel Rejas, David Rodríguez, Esther García y Jaime Fernández Cid antes de la proyección"
            }
        ]
    },
    {
        "id": "blancanieves-2012",
        "title": "Blancanieves",
        "originalTitle": "Blancanieves",
        "poster": "images/blancanieves-2012.jpg",
        "director": "Pablo Berger",
        "cast": [
            "Macarena García",
            "Maribel Verdú",
            "Josep Maria Pou",
            "Ángela Molina",
            "Emilio Gavira",
            "Daniel Giménez Cacho",
            "Sofía Oria",
            "Pere Ponce",
            "Inma Cuesta",
            "Ramón Barea"
        ],
        "year": 2012,
        "duration": 104,
        "country": "España, Francia",
        "genres": [
            "Drama",
            "Años 20",
            "Melodrama",
            "Toros",
            "Cuentos",
            "Cine mudo"
        ],
        "synopsis": "Una original visión del popular cuento de los hermanos Grimm, ambientada en los años 20 en el sur de España. Blancanieves es Carmen, una bella joven con una infancia atormentada por su terrible madrastra, Encarna. Huyendo de su pasado, Carmen, emprenderá un apasionante viaje acompañada por sus nuevos amigos: una troupe de enanos toreros.",
        "screenings": [
            {
                "cinema": "Academia de Cine",
                "date": "2026-12-18",
                "time": "19:00",
                "version": "Libros de cine: Presentación de 'Escribir en imágenes: Conversaciones sobre el cine sensorial de Pablo Berger' con Vicente Rodríguez Ortega, Santiago Tabernero y Pablo Berger antes de la proyección"
            }
        ]
    },
    {
        "id": "the-scent-of-things-remembered-2025",
        "title": "El aroma de las cosas recordadas",
        "originalTitle": "A Memória do Cheiro das Coisas",
        "poster": "images/the-scent-of-things-remembered-2025.jpg",
        "director": "António Ferreira",
        "cast": [
            "José Martins",
            "Mina Andala",
            "Pedro Diogo",
            "Miguel Borges",
            "Ágata Pinho"
        ],
        "year": 2025,
        "duration": 100,
        "country": "Portugal, Brasil",
        "genres": [
            "Drama"
        ],
        "synopsis": "Arménio, un antiguo combatiente de la guerra colonial portuguesa marcado por los recuerdos de Angola, es ingresado en una residencia de ancianos tras sufrir un problema de salud. Allí entabla una estrecha relación con Hermínia, una cuidadora de origen caboverdiano que lo obliga a confrontar los fantasmas de su pasado colonial y familiar.",
        "screenings": []
    },
    {
        "id": "el-cerebro-1988",
        "title": "El cerebro",
        "originalTitle": "The Brain",
        "poster": "images/el-cerebro-1988.jpg",
        "director": "Ed Hunt",
        "cast": [
            "Tom Bresnahan",
            "Cynthia Preston",
            "David Gale",
            "George Buza",
            "Christine Kossak",
            "Bret Pearson",
            "Bernice Quiggan",
            "Susannah Hoffmann"
        ],
        "year": 1988,
        "duration": 94,
        "country": "Canadá, Estados Unidos",
        "genres": [
            "Terror",
            "Ciencia ficción",
            "Monstruos",
            "Extraterrestres",
            "Body Horror",
            "Televisión"
        ],
        "synopsis": "Al rebelde estudiante Tom Majelewski le envían a un famoso instituto de investigación psicológica en donde le someten, a pesar suyo, a experimentos de control mental dirigidos por el misterioso fundador del centro: el Dr. Blake. Plagado de alucinaciones, Tom pronto se entera del terrible secreto del instituto; un enorme cerebro capaz de provocar arbitrariamente en la gente actos de terrible violencia. Cuando el hambre del cerebro se hace insaciable, sólo queda Tom entre los hipnotizados ciudadanos para luchar contra la cruel amenaza.",
        "screenings": []
    },
    {
        "id": "la-virgen-de-la-tosquera-2025",
        "title": "La virgen de la tosquera",
        "originalTitle": "La virgen de la tosquera",
        "poster": "images/la-virgen-de-la-tosquera-2025.jpg",
        "director": "Laura Casabé",
        "cast": [
            "Dolores Oliverio",
            "Fernanda Echevarría",
            "Luisa Merelas",
            "Agustín Sosa",
            "Isabel Bracamonte",
            "Candela Flores",
            "Víctor López",
            "Dady Brieva"
        ],
        "year": 2025,
        "duration": 95,
        "country": "Argentina, México, España",
        "genres": [
            "Fantástico",
            "Intriga",
            "Drama",
            "Terror",
            "Amistad",
            "Magia",
            "Familia"
        ],
        "synopsis": "Natalia, Mariela y Josefina son tres inseparables amigas que viven en las afueras de Buenos Aires y están locamente enamoradas de Diego, su amigo de la infancia. En un verano caluroso de 2001, tras el estallido de violencia que terminó en una profunda crisis económica y social, aparece Silvia, más mayor y más mundana, que cautiva a Diego. Natalia, decidida a reconquistar a Diego, pide ayuda a su abuela, Rita, que la adentrará en el reino de los hechizos y la magia negra.",
        "screenings": []
    },
    {
        "id": "la-invasio-dels-barbars-2025",
        "title": "La invasió dels bàrbars",
        "originalTitle": "La invasió dels bàrbars",
        "poster": "images/la-invasio-dels-barbars-2025.jpg",
        "director": "Vicent Monsonís",
        "cast": [
            "Jordi Ballester",
            "Jordi Cadellans",
            "Olga Alamán",
            "Rosa López",
            "Pep Munné",
            "Enric Benavent",
            "Fermí Reixach",
            "Pepa Juan"
        ],
        "year": 2025,
        "duration": 117,
        "country": "España",
        "genres": [
            "Drama",
            "Años 30",
            "Franquismo"
        ],
        "synopsis": "En 1939, Esperanza, una joven conservadora del Museo del Prado es interrogada por la desaparición de un cuadro que un coronel quiere incautar. Ochenta años después, su nieta Aurora busca sus restos en una de las fosas comunes del franquismo.",
        "screenings": [
            {
                "cinema": "Cines Embajadores",
                "date": "2026-12-12",
                "time": "12:00"
            }
        ]
    },
    {
        "id": "gazelle-2025",
        "title": "Gazelle",
        "originalTitle": "Gazelle",
        "poster": "images/gazelle-2025.jpg",
        "director": "Nadir Sarıbacak, Samy Pioneer",
        "cast": [
            "Nadir Sarıbacak",
            "Abraham Taylor",
            "Faysal Ahmed",
            "Ziad Alezabi",
            "Salem Hadeed",
            "Emine Bayındır",
            "Sare Aydoğan",
            "Ayhan Hulagu"
        ],
        "year": 2025,
        "duration": 100,
        "country": "Estados Unidos, Turquía",
        "genres": [
            "Drama",
            "Inmigración"
        ],
        "synopsis": "Solo en Nueva York, Yakup se aferra a la esperanza de un reencuentro. A medida que la espera se prolonga, su percepción del tiempo y de la realidad empieza a desvanecerse.",
        "screenings": [
            {
                "cinema": "Cines Embajadores",
                "date": "2027-01-11",
                "time": "20:00"
            }
        ]
    },
    {
        "id": "inside-the-uffizi-2021",
        "title": "Inside the Uffizi",
        "originalTitle": "Inside the Uffizi",
        "poster": "images/inside-the-uffizi-2021.jpg",
        "director": "Corinna Belz, Enrique Sánchez Lansch",
        "cast": [
            "Eike Schmidt"
        ],
        "year": 2021,
        "duration": 96,
        "country": "Alemania",
        "genres": [
            "Documental",
            "Arte",
            "Pintura",
            "Museos"
        ],
        "synopsis": "Las puertas ocultas se abren en esta película sobre la emblemática Galería de los Uffizi, que alberga la colección de arte renacentista más importante del mundo. Guiados por la pasión, el director alemán Eike Schmidt y su equipo italiano dominan el delicado equilibrio entre conservación y renovación. Nos sumergimos en las famosas obras maestras que cautivan a visitantes de todas las edades y nacionalidades.",
        "screenings": []
    },
    {
        "id": "lisboa-story-1994",
        "title": "Historias de Lisboa",
        "originalTitle": "Lisbon Story",
        "poster": "images/lisboa-story-1994.jpg",
        "director": "Wim Wenders",
        "cast": [
            "Rüdiger Vogler",
            "Patrick Bauchau",
            "Teresa Salgueiro",
            "Vasco Sequeira",
            "Manoel de Oliveira",
            "Canto e Castro",
            "Viriato José da Silva",
            "João Canijo"
        ],
        "year": 1994,
        "duration": 100,
        "country": "Alemania, Portugal, Francia",
        "genres": [
            "Drama",
            "Música"
        ],
        "synopsis": "Un cineasta alemán pide a un amigo, técnico de sonido, que se reúna con él en Lisboa. Cuando éste llega, el director ha desaparecido, dejando unas cintas con imágenes pero sin sonido. El técnico recorre incansablemente las calles de Lisboa, grabando los sonidos del casco viejo de la ciudad para completar las imágenes grabadas por su amigo.",
        "screenings": []
    },
    {
        "id": "ghost-in-the-shell-2-innocence-2004",
        "title": "Ghost in the Shell 2: Innocence",
        "originalTitle": "Inosensu: Kôkaku kidôtai (Ghost in the Shell 2: Innocence)",
        "poster": "images/ghost-in-the-shell-2-innocence-2004.jpg",
        "director": "Mamoru Oshii",
        "cast": [
            "Akio Ôtsuka",
            "Atsuko Tanaka",
            "Kôichi Yamadera",
            "Tamio Ôki",
            "Yutaka Nakano",
            "Naoto Takenaka",
            "Gou Aoba",
            "Eisuke Asakura"
        ],
        "year": 2004,
        "duration": 100,
        "country": "Japón",
        "genres": [
            "Animación",
            "Ciencia ficción",
            "Drama",
            "Misterio",
            "Thriller",
            "Cyberpunk"
        ],
        "synopsis": "Tras la desaparición de la Mayor Motoko Kusanagi, Batou, detective cyborg de la Seguridad Pública, investiga unos homicidios cometidos por androides diseñados para el sexo. La búsqueda del asesino acaba convirtiéndose en la lucha de Batou por aferrarse a lo que le queda de humanidad. Lo único que conserva Batou de su humanidad es el cerebro y el recuerdo de una mujer. De algún modo, está seguro de que ella continúa viva en algún lugar de la inmensidad de la Red…",
        "screenings": [
            {
                "cinema": "Cines Verdi",
                "date": "2026-12-11",
                "time": "22:30"
            }
        ]
    },
    {
        "id": "ernest-y-celestine-cuentos-de-invierno-2017",
        "title": "Ernest & Celestine, cuentos de invierno",
        "originalTitle": "Ernest et Célestine en hiver",
        "poster": "images/ernest-y-celestine-cuentos-de-invierno-2017.jpg",
        "director": "Julien Cheng, Jean-Christophe Roger",
        "cast": [
            "Pauline Brunner",
            "Xavier Fagnon"
        ],
        "year": 2017,
        "duration": 52,
        "country": "Francia",
        "genres": [
            "Animación",
            "Infantil",
            "Cuentos"
        ],
        "synopsis": "Ernest es un oso muy grande con espíritu de artista y un corazón generoso. Con él vive Celestine, una ratita huérfana que hace tiempo acogió en su casa. Juntos vivirán todo tipo de aventuras mientras se preparan para la llegada del invierno.",
        "screenings": []
    },
    {
        "id": "los-ninos-salvajes-2012",
        "title": "Los niños salvajes",
        "originalTitle": "Los niños salvajes",
        "poster": "images/los-ninos-salvajes-2012.jpg",
        "director": "Patricia Ferreira",
        "cast": [
            "Marina Comas",
            "Àlex Monner",
            "Albert Baró",
            "Aina Clotet",
            "Ana Fernández",
            "José Luis García Pérez",
            "Montse Germán",
            "Francesc Orella"
        ],
        "year": 2012,
        "duration": 100,
        "country": "España",
        "genres": [
            "Drama",
            "Adolescencia"
        ],
        "synopsis": "Álex, Gabi y Oki, tres adolescentes que viven en una gran ciudad, son unos perfectos desconocidos para sus padres, para sus profesores y para sí mismos. Su aislamiento emocional, llevado al límite, tendrá inesperadas y terribles consecuencias que sacudirán a la sociedad.",
        "screenings": []
    },
    {
        "id": "viaje-al-cuarto-de-una-madre-2018",
        "title": "Viaje al cuarto de una madre",
        "originalTitle": "Viaje al cuarto de una madre",
        "poster": "images/viaje-al-cuarto-de-una-madre-2018.jpg",
        "director": "Celia Rico",
        "cast": [
            "Lola Dueñas",
            "Anna Castillo",
            "Pedro Casablanc",
            "Noemí Hopper",
            "Marisol Membrillo",
            "Susana Abaitua",
            "Ana Mena",
            "Adelfa Calvo"
        ],
        "year": 2018,
        "duration": 95,
        "country": "España, Francia",
        "genres": [
            "Drama",
            "Familia"
        ],
        "synopsis": "Leonor quiere marcharse de casa, pero no se atreve a decírselo a su madre. Estrella no quiere que se vaya, pero tampoco es capaz de retenerla a su lado. Madre e hija tendrán que afrontar esa nueva etapa de la vida en la que su mundo en común se tambalea.",
        "screenings": []
    },
    {
    "id": "vampiros-a-la-sombra-1990",
    "title": "Vampiros a la sombra",
    "originalTitle": "Sundown: The Vampire in Retreat",
    "poster": "images/vampiros-a-la-sombra-1990.jpg",
    "director": "Anthony Hickox",
    "cast": [
        "David Carradine",
        "Morgan Brittany",
        "Bruce Campbell",
        "Jim Metzler",
        "Maxwell Caulfield",
        "Deborah Foreman",
        "M. Emmet Walsh",
        "John Ireland",
        "Dana Ashbrook"
    ],
    "year": 1990,
    "duration": 104,
    "country": "Estados Unidos",
    "genres": [
        "Comedia",
        "Terror",
        "Western"
    ],
    "synopsis": "Una comunidad de vampiros se establece en el oeste norteamericano, donde están lejos del apetito por la sangre humana. Pero la llegada de una familia de humanos se convierte en una gran tentación para ellos.",
    "screenings": []
    },
    {
        "id": "navidades-infernales-1980",
        "title": "Navidades infernales",
        "originalTitle": "You Better Watch Out",
        "poster": "images/navidades-infernales-1980.jpg",
        "director": "Lewis Jackson",
        "cast": [
            "Brandon Maggart",
            "Jeffrey DeMunn",
            "Dianne Hull",
            "Andy Fenwick",
            "Brian Neville",
            "Joe Jamrog",
            "Wally Moran",
            "Gus Salud",
            "Ellen McElduff",
            "Brian Hartigan",
            "Peter Neuman",
            "Lance Holcomb"
        ],
        "year": 1980,
        "duration": 100,
        "country": "Estados Unidos",
        "genres": [
            "Terror",
            "Slasher",
            "Navidad"
        ],
        "synopsis": "Esta es la historia de un niño que ama la Navidad y que se queda traumatizado cuando se entera que Papá Noel no es real. Durante el resto de su vida, fabricará juguetes para intentar hacer realidad el espíritu navideño. Se obsesiona con el comportamiento de los niños y la calidad de los juguetes que fabrica. Cuando se encuentra con la hipocresía y el cinismo de muchas personas, reacciona provocando una ola de asesinatos navideños. En opinión del realizador de Pink Flamingos, John Waters, \"la mejor película navideña de todos los tiempos\".",
        "screenings": []
    },
    {
        "id": "el-samurai-y-el-prisionero-2026",
        "title": "El samurái y el prisionero",
        "originalTitle": "Kokurojo (The Samurai and the Prisoner)",
        "poster": "images/el-samurai-y-el-prisionero-2026.jpg",
        "director": "Kiyoshi Kurosawa",
        "cast": [
            "Masahiro Motoki",
            "Masaki Suda",
            "Yuriko Yoshitaka",
            "Munetaka Aoki",
            "Jô Odagiri",
            "Tasuku Emoto",
            "Ryōta Miyadate"
        ],
        "year": 2026,
        "duration": 147,
        "country": "Japón",
        "genres": [
            "Thriller",
            "Drama",
            "Intriga",
            "Japón feudal",
            "Crimen",
            "Whodunit"
        ],
        "synopsis": "Cuando el señor Murashige Araki se rebela contra el tiránico Nobunaga Oda, se ve asediado entre los muros de su propio castillo. Aislado, se enfrenta a una serie de misteriosos crímenes que hacen añicos el frágil orden de su corte, sumiendo a la fortaleza en el miedo y la desconfianza. Con el ejército de Oda cada vez más cerca y un traidor escondido entre sus filas, Murashige se ve obligado a forjar una incómoda alianza con Kanbei Kuroda, un brillante pero peligroso estratega que se encuentra prisionero en las mazmorras. Con la ayuda de su esposa Chiyoho y de sus generales más leales, Murashige debe descubrir la verdad antes de que el castillo caiga.",
        "screenings": []
    },
    {
        "id": "fomos-ficando-sos-2025",
        "title": "Fomos ficando sós",
        "originalTitle": "Fomos ficando sós",
        "poster": "images/fomos-ficando-sos-2025.jpg",
        "director": "Adrián Canoura",
        "cast": [
            "Raúl Canoura"
        ],
        "year": 2025,
        "duration": 81,
        "country": "España",
        "genres": [
            "Documental"
        ],
        "synopsis": "Adrián se embarca en el barco donde su padre navegó durante más de treinta años: busca entender el silencio y la distancia que los marcó. Un retrato poético sobre la soledad, la memoria, las herencias de los oficios y el vínculo entre generaciones.",
        "screenings": []
    },
    {
        "id": "espantapajaros-1973",
        "title": "Espantapájaros",
        "originalTitle": "Scarecrow",
        "poster": "images/espantapajaros-1973.jpg",
        "director": "Jerry Schatzberg",
        "cast": [
            "Al Pacino",
            "Gene Hackman",
            "Dorothy Tristan",
            "Ann Wedgeworth",
            "Richard Lynch",
            "Eileen Brennan",
            "Penelope Allen",
            "Richard Hackman",
            "Al Cingolani",
            "Rutanya Alda"
        ],
        "year": 1973,
        "duration": 112,
        "country": "Estados Unidos",
        "genres": [
            "Drama",
            "Road Movie",
            "Buddy Film",
            "Pobreza"
        ],
        "synopsis": "Max, un presidiario recién salido de la cárcel, maduro, camorrista y pendenciero, encuentra en la carretera, mientras hace autostop, a Lionel, un vagabundo sin destino, mucho más joven que él y de una gran ingenuidad y candidez, al que ofrece la posibilidad de unirse a él como socio en el negocio de lavado de automóviles que pretende montar en Pittsburgh, y con el que aspira a poner fin a su carrera de habitante perpetuo de todo tipo de prisiones. Lionel acepta y, a partir de ese momento, ambos inician un particular periplo viajando como autostopistas o colándose en los furgones de carga de los trenes.",
        "screenings": []
    },
    {
        "id": "out-of-the-blue-1980",
        "title": "Out of the Blue",
        "originalTitle": "Out of the Blue",
        "poster": "images/out-of-the-blue-1980.jpg",
        "director": "Dennis Hopper",
        "cast": [
            "Linda Manz",
            "Dennis Hopper",
            "Sharon Farrell",
            "Don Gordon",
            "Raymond Burr",
            "Eric Allen",
            "Fiona Brody",
            "David L. Crowley",
            "John Anderson",
            "Jim Byrnes"
        ],
        "year": 1980,
        "duration": 93,
        "country": "Estados Unidos",
        "genres": [
            "Drama",
            "Cine independiente USA",
            "Drama social",
            "Familia"
        ],
        "synopsis": "Cebe es una adolescente rebelde obsesionada con Elvis. Su padre está en prisión tras haber estrellado, en estado de ebriedad, su camión contra un autobús escolar, y su madre es una camarera adicta a las drogas. Con la puesta en libertad de Don, la familia intenta retomar el vínculo, pero el trauma del pasado se hace presente con fuerza.",
        "screenings": []
    },
    {
        "id": "el-amanecer-del-impresionismo-paris-1874-2025",
        "title": "El amanecer del impresionismo, París 1874",
        "originalTitle": "Dawn of Impressionism: Paris 1874",
        "poster": "images/el-amanecer-del-impresionismo-paris-1874-2025.jpg",
        "director": "Ali Ray",
        "cast": [],
        "year": 2025,
        "duration": 90,
        "country": "Reino Unido",
        "genres": [
            "Documental",
            "Pintura"
        ],
        "synopsis": "En París en 1874 los impresionistas organizaron su primera exposición. Un momento clave de la historia del arte, narrado por la prensa, los artistas y los parisinos de la época.",
        "screenings": [
            {
                "cinema": "Cines Conde Duque",
                "date": "2027-02-04",
                "time": "19:00"
            }
        ]
    },
    {
        "id": "los-ojos-sin-rostro-1960",
        "title": "Los ojos sin rostro",
        "originalTitle": "Les Yeux sans visage",
        "poster": "images/los-ojos-sin-rostro-1960.jpg",
        "director": "Georges Franju",
        "cast": [
            "Pierre Brasseur",
            "Alida Valli",
            "Juliette Mayniel",
            "Edith Scob",
            "François Guérin",
            "Alexandre Rignault",
            "Béatrice Altariba"
        ],
        "year": 1960,
        "duration": 90,
        "country": "Francia",
        "genres": [
            "Terror",
            "Thriller",
            "Crimen",
            "Asesinos en serie",
            "Película de culto"
        ],
        "synopsis": "En París, un brillante y desquiciado cirujano rapta chicas con el fin de utilizar su piel para reconstruir la belleza de su hija, destrozada por un trágico accidente del que él se siente culpable.",
        "screenings": [
            {
                "cinema": "Cines Renoir",
                "date": "2026-12-17",
                "time": "20:30",
                "version": "Coloquio posterior de la cineasta Alicia Albares."
            }
        ]
    },
    {
        "id": "entre-fronteras-2025",
        "title": "Entre fronteras",
        "originalTitle": "Between Borders",
        "poster": "images/entre-fronteras-2025.jpg",
        "director": "Mark Freiburger",
        "cast": [
            "Stelio Savante",
            "Gabriel Spahiu",
            "Michael Paul Chan",
            "Jude S. Walko",
            "Alina Berzunteanu",
            "Adrian Titieni",
            "Ioan Paraschiv",
            "Elizabeth Mitchell"
        ],
        "year": 2025,
        "duration": 87,
        "country": "Estados Unidos",
        "genres": [
            "Drama",
            "Inmigración",
            "Familia",
            "Basado en hechos reales"
        ],
        "synopsis": "En pleno colapso de la Unión Soviética, la familia Petrosyan se ve obligada a abandonar su hogar en Azerbaiyán debido a la persecución que sufre por sus raíces armenias. Ivan, Violetta y sus dos hijas buscan comenzar una nueva vida en Rusia, pero allí vuelven a enfrentarse al rechazo y la discriminación.",
        "screenings": []
    },
    {
        "id": "el-coleccionista-danes-de-delacroix-a-gauguin-2021",
        "title": "El coleccionista danés: de Delacroix a Gauguin",
        "originalTitle": "Exhibition On Screen: The Danish Collector - Delacroix To Gauguin",
        "poster": "images/el-coleccionista-danes-de-delacroix-a-gauguin-2021.jpg",
        "director": "David Bickerstaff",
        "cast": [
            "David Rintoul"
        ],
        "year": 2021,
        "duration": 82,
        "country": "Reino Unido",
        "genres": [
            "Documental",
            "Pintura"
        ],
        "synopsis": "Durante muchos años nadie se interesó por el arte de los impresionistas. Artistas como Monet, Degas y Renoir fueron atacados y despreciados por la crítica y la sociedad quedando en la ruina como resultado. Entonces ocurrió algo extraordinario. Surgió una nueva corriente de coleccionistas y, en poco tiempo, estaban luchando por adquirir cualquier obra que pudieran encontrar de estos nuevos artistas radicales. Entre ellos estaba el visionario danés Wilhelm Hansen. Fue un momento en la historia del arte; lleno de drama, intriga y subterfugios.",
        "screenings": []
    },
    {
        "id": "el-dulce-porvenir-1997",
        "title": "El dulce porvenir",
        "originalTitle": "The Sweet Hereafter",
        "poster": "images/el-dulce-porvenir-1997.jpg",
        "director": "Atom Egoyan",
        "cast": [
            "Ian Holm",
            "Caerthan Banks",
            "Sarah Polley",
            "Tom McCamus",
            "Gabrielle Rose",
            "Alberta Watson",
            "Maury Chaykin",
            "Stephanie Morgenstern"
        ],
        "year": 1997,
        "duration": 112,
        "country": "Canadá",
        "genres": [
            "Drama",
            "Drama judicial / Abogados/as",
            "Vida rural",
            "Zonas frías/polares"
        ],
        "synopsis": "Un autobús escolar se despeña montaña abajo y se hunde en un lago helado. En el accidente mueren todos los niños del pueblo. El abogado Mitchell Stevens se entrevista con los padres, reabre sus heridas del pasado y les propone llevar el caso a los tribunales.",
        "screenings": []
    },
    {
        "id": "los-monaguillos-2025",
        "title": "Los monaguillos",
        "originalTitle": "Ministranci",
        "poster": "images/los-monaguillos-2025.jpg",
        "director": "Piotr Domalewski",
        "cast": [
            "Tobiasz Wajda",
            "Bruno Blach-Baar",
            "Mikolaj Juszczyk",
            "Slawomir Orzechowski",
            "Filip Juszczyk",
            "Daria Kalinchuk",
            "Tomasz Schuchardt",
            "Kamila Urzedowska",
            "Artur Paczesny",
            "Katarzyna Pietruska",
            "Dominika Bednarczyk",
            "Michal Majnicz",
            "Karolina Adamczyk"
        ],
        "year": 2025,
        "duration": 106,
        "country": "Polonia",
        "genres": [
            "Comedia",
            "Drama"
        ],
        "synopsis": "A través de la mirada de un grupo de monaguillos, la película retrata el momento en que la infancia empieza a dejar paso a una comprensión más compleja del mundo. Entre la tradición religiosa, la familia y las expectativas de la comunidad, los jóvenes protagonistas descubren las contradicciones de los adultos mientras intentan definir sus propios principios. Con una puesta en escena natural y una gran sensibilidad hacia sus personajes, ofrece una reflexión sobre la pérdida de la inocencia, la amistad, la fe y la construcción de la identidad moral, componiendo un retrato honesto y profundamente humano del tránsito hacia la madurez. Una trama trepidante y sorprendente, junto con las soluciones poco convencionales a las que recurren los protagonistas, mantienen al espectador en vilo. En algunos momentos también provocan la risa, ya que la película contiene una buena dosis de humor.",
        "screenings": []
    },
    {
        "id": "minghun-2023",
        "title": "Minghun",
        "originalTitle": "Minghun",
        "poster": "images/minghun-2023.jpg",
        "director": "Jan P. Matuszyński",
        "cast": [
            "Marcin Dorociński",
            "Daxing Zhang",
            "Natalia Bui",
            "Ewelina Starejki",
            "Wiktoria Gorodecka",
            "Grażyna Sobocińska"
        ],
        "year": 2023,
        "duration": 91,
        "country": "Polonia",
        "genres": [
            "Drama"
        ],
        "synopsis": "Partiendo del antiguo ritual chino del matrimonio póstumo, la narración construye una historia de resonancia universal sobre el duelo, la memoria y los lazos que perduran más allá de la muerte. Sin recurrir al sentimentalismo, aborda el dolor de unos padres que han perdido a sus hijos desde la contención y la delicadeza, encontrando en la fricción entre culturas un espacio de diálogo y comprensión. Su sobria puesta en escena y la profundidad emocional de los personajes convierten esta propuesta en una reflexión serena sobre la despedida, el amor y la necesidad de hallar sentido incluso en la ausencia, recordando que las emociones esenciales trascienden cualquier frontera. A pesar de abordar un tema difícil, la película tiene muchos momentos de humor y se caracteriza por la ligereza y sutileza de su narración.",
        "screenings": []
    },
    {
        "id": "simona-kossak-2024",
        "title": "Simona Kossak",
        "originalTitle": "Simona Kossak",
        "poster": "images/simona-kossak-2024.jpg",
        "director": "Adrian Panek",
        "cast": [
            "Sandra Drzymalska",
            "Jakub Gierszal",
            "Agata Kulesza",
            "Borys Szyc",
            "Nika Wichlacz",
            "Marianna Zydek",
            "Marta Stalmierska",
            "Olga Boladz",
            "Dariusz Chojnacki",
            "Robert Gonera",
            "Tomasz Sapryk",
            "Kacper Kuszewski",
            "Paulina Zwierz",
            "Orina Krajewska",
            "Krystian Pesta",
            "Arkadiusz Cyran"
        ],
        "year": 2024,
        "duration": 100,
        "country": "Polonia",
        "genres": [
            "Drama",
            "Biográfico",
            "Histórico",
            "Naturaleza"
        ],
        "synopsis": "Inspirada en la extraordinaria vida de la célebre científica y ecologista polaca, esta obra propone mucho más que un retrato biográfico. Es la historia de una mujer que desafía las expectativas sociales para vivir de acuerdo con sus propias convicciones, estableciendo un vínculo excepcional con la naturaleza. Entre el drama personal y el amor al mundo salvaje, la película reflexiona sobre la libertad, la independencia y el compromiso con el medioambiente. Con una puesta en escena de gran fuerza visual, reivindica el valor de quienes se atreven a seguir un camino propio frente a la incomprensión de su entorno.",
        "screenings": []
    },
    {
        "id": "mucha-mierda-2025",
        "title": "Mucha mierda",
        "originalTitle": "Mucha mierda",
        "poster": "images/mucha-mierda-2025.jpg",
        "director": "Alba Sotorra",
        "cast": [
            "José Carlos Plaza",
            "Tina Sáinz",
            "Alberto Alonso",
            "Petra Martínez",
            "Enriqueta Carballeira",
            "Ana Belén",
            "Rosa León",
            "Marisa Paredes",
            "Gloria Berrocal",
            "José Sacristán",
            "Juan Margallo",
            "Vicente Cuesta",
            "Alicia Sánchez",
            "Joaquín Estefanía",
            "Lola Blasco",
            "Manuela Velasco",
            "Carmen Morales",
            "Carolina Yuste",
            "Concha Velasco",
            "Juan Diego",
            "Rocío Durcal",
            "Lola Flores"
        ],
        "year": 2025,
        "duration": 84,
        "country": "España",
        "genres": [
            "Documental",
            "Años 70",
            "Documental sobre cine",
            "Trabajo/empleo",
            "Teatro"
        ],
        "synopsis": "Ningún teatro de Madrid sube el telón el 4 de febrero de 1975. \"Por incomparecencia de los actores se suspende la función\", rezaban los carteles que colgaban de sus puertas. Es el primer día de una huelga histórica de actrices y actores que paralizará toda la actividad del país durante nueve días. Exigen lo que marca la ley: librar un día a la semana.\n\nLo que comienza siendo una reivindicación laboral se convierte en un desafío político cuando figuras como Sara Montiel o Lola Flores apoyan el paro. Pese al intento de amordazar a la prensa, la noticia recorre el mundo. Los artistas reciben telegramas de apoyo de más de 80 países, incluidos nombres como Bernardo Bertolucci.\n\nLa brigada político social se infiltra entre los huelguistas para controlar a los cabecillas y dinamitar la insólita unión de toda una profesión. El 8 de febrero la policía detiene a ocho huelguistas. Cuatro son encarcelados. Se les acusa de pertenecer a grupos terroristas.\n\nAna Belén, Tina Sainz, Juan Diego, José Sacristán, Concha Velasco, Rocío Dúrcal, Marisa Paredes, Juan Margallo o Petra Martínez son solo algunos de los artistas que estuvieron en primera línea arriesgando su carrera e incluso su libertad. Esta es la historia, narrada por sus protagonistas, como nunca antes se ha contado. Sin censura.",
        "screenings": []
    },
    {
        "id": "pasos-perdidos-2015",
        "title": "Pasos perdidos",
        "originalTitle": "Pasos perdidos",
        "poster": "images/pasos-perdidos-2015.jpg",
        "director": "José Antonio Torres",
        "cast": [],
        "year": 2015,
        "duration": 60,
        "country": "España",
        "genres": [
            "Documental",
            "Animación"
        ],
        "synopsis": "Pasos perdidos profundiza en la evolución del pensamiento democrático y la defensa de los derechos civiles en el seno del ejército español durante los siglos XIX y XX. El documental recorre procesos históricos fundamentales como las Cortes de Cádiz, el Sexenio Democrático y la Transición, poniendo especial foco en la Unión Militar Democrática (UMD). Esta organización clandestina desempeñó un papel estratégico crucial al desarticular movimientos golpistas que ponían en riesgo la estabilidad del país. Con el testimonio de prestigiosos especialistas y una propuesta visual que combina recreaciones animadas con material histórico real, la obra rinde homenaje a los militares que apostaron por la modernidad y la democracia.",
        "screenings": []
    },
    {
        "id": "sonata-2021",
        "title": "Sonata",
        "originalTitle": "Sonata",
        "poster": "images/sonata-2021.jpg",
        "director": "Bartosz Blaschke",
        "cast": [
            "Michal Sikorski",
            "Malgorzata Foremniak",
            "Lukasz Simlat",
            "Konrad Kakol",
            "Irena Melcer",
            "Lech Dyblik",
            "Jerzy Stuhr",
            "Grazyna Sobocinska",
            "Barbara Wypych",
            "Roman Gancarczyk",
            "Weronika Humaj",
            "Cezary Lukaszewicz",
            "Beata Schimscheiner",
            "Anna Krotoska"
        ],
        "year": 2021,
        "duration": 118,
        "country": "Polonia",
        "genres": [
            "Drama"
        ],
        "synopsis": "La película cuenta la historia real de Grzegorz Płonka, un músico talentoso que durante años vivió en silencio tras ser diagnosticado erróneamente con autismo, cuando en realidad sufría una profunda pérdida auditiva.\n\nEsta emocionante historia acompaña el proceso de descubrimiento de un joven cuya vida cambia al encontrar una nueva forma de relacionarse con el mundo. La música se convierte en una herramienta de comunicación, crecimiento y afirmación personal, mientras la película explora temas como la inclusión, la empatía y la confianza en las propias capacidades.\n\nCon un tono cercano y profundamente humano, ofrece un relato esperanzador sobre el poder transformador de las oportunidades y la importancia de reconocer el talento allí donde otros solo perciben limitaciones. Una obra inspiradora que reivindica la perseverancia, el derecho a ser escuchado y la capacidad del arte para cambiar una vida. A lo largo de toda esta hermosa historia, el espectador está acompañado por los pintorescos paisajes de las montañas del sur de Polonia.",
        "screenings": []
    },
    {
        "id": "perdida-de-equilibrio-2024",
        "title": "Pérdida de equilibrio",
        "originalTitle": "Utrata równowagi",
        "poster": "images/perdida-de-equilibrio-2024.jpg",
        "director": "Korek Bojanowski",
        "cast": [
            "Nel Kaczmarek",
            "Tomasz Schuchardt",
            "Angelika Smyrgala",
            "Oskar Rybaczek",
            "Mikolaj Matczak",
            "Maria Wróbel",
            "Maksymilian Piotrowski",
            "Pola Jodlowiec",
            "Kamila Janik",
            "Tamara Arciuch",
            "Andrzej Klak"
        ],
        "year": 2024,
        "duration": 94,
        "country": "Polonia",
        "genres": [
            "Drama",
            "Cine dentro del cine"
        ],
        "synopsis": "Ambientada en una prestigiosa escuela de interpretación, la película examina las tensiones entre vocación, ambición y poder. A medida que sus protagonistas se enfrentan a los límites de la creación artística, plantea preguntas sobre la ética, la autoridad y el coste emocional de la búsqueda de la excelencia. Con un pulso narrativo intenso y un notable trabajo interpretativo, construye un retrato incisivo de las dinámicas que pueden surgir en los procesos de formación artística e invita a reflexionar sobre la delgada línea que separa la exigencia del abuso y el precio de perseguir el reconocimiento. La historia aborda el tema universal del acoso laboral de una manera ambigua e intrigante, creando una fuerte tensión.",
        "screenings": []
    },
    {
        "id": "clausura-blaise-cuatro-perros-2026",
        "title": "Clausura: Blaise + Cuatro perros",
        "originalTitle": "Blaise + Cuatro perros",
        "poster": "images/clausura-blaise-cuatro-perros-2026.jpg",
        "director": "Varios autores (Néstor Fernández; Jean-Paul Guigue, Dimitri Planchon)",
        "cast": [],
        "year": 2026,
        "duration": 120,
        "country": "España, Francia",
        "genres": [
            "Animación",
            "Comedia"
        ],
        "synopsis": "Proyecciones incluidas en la sesión:\n\n'Cuatro perros' (Néstor Fernández | España, 2026, 9'): cuatro perros esperan a la salida de un supermercado y, hartos de quedarse fuera, deciden hacerse pasar por humanos disfrazándose con una gabardina, un sombrero y unas gafas de broma.\n\n'Blaise' (Jean-Paul Guigue, Dimitri Planchon | Francia, 2026, 81'): una sátira de clase y familia en animación cut-out sobre los miembros de la familia Savage y su hijo Blaise, de 16 años, quien se deja arrastrar por Joséphine a una revuelta tan violenta como absurda.",
        "screenings": [
            {
                "cinema": "Cineteca Madrid",
                "date": "2026-12-13",
                "time": "20:00",
                "version": "Sesión de clausura y entrega de premios. Con la presencia de Néstor Fernández"
            }
        ]
    },
    {
        "id": "big-shark-2023",
        "title": "Big Shark",
        "originalTitle": "Big Shark",
        "poster": "images/big-shark-2023.jpg",
        "director": "Tommy Wiseau",
        "cast": [
            "Tommy Wiseau",
            "Greg Sestero",
            "Isaiah LaBorde",
            "Erica Mary Gillheeney",
            "Ashton Leigh",
            "Mark Valeriano",
            "Wayne Douglas Morgan",
            "Thomas Johnston",
            "Kaleb Naquin",
            "Raul Phoenix",
            "Jeff Pearson",
            "Joseph Poliquin"
        ],
        "year": 2023,
        "duration": 99,
        "country": "Estados Unidos",
        "genres": [
            "Terror",
            "Tiburones",
            "Bomberos",
            "Serie B"
        ],
        "synopsis": "Tres bomberos deberán salvar Nueva Orleans del ataque de un tiburón.",
        "screenings": [
            {
                "cinema": "mk2 Cine Paz",
                "date": "2027-02-03",
                "time": "21:30"
            }
        ]
    },
    {
        "id": "cortos-en-cine-el-dia-mas-corto-2025",
        "title": "Cortos en cine: El día más corto",
        "originalTitle": "Cortos en cine: El día más corto",
        "poster": "images/cortos-en-cine-el-dia-mas-corto-2025.jpg",
        "director": "Varios autores (Joel Cánovas, Guillermo Polo, Rubén Guindo, Polo Menárguez, Teresa Bellón, César F. Calvillo)",
        "cast": [],
        "year": 2025,
        "duration": 90,
        "country": "España",
        "genres": [
            "Cortometraje"
        ],
        "synopsis": "Sesión especial dentro de la iniciativa El día más corto [ED+C] para celebrar el solsticio de invierno, comisariada por José Luis Palacios y Beatriz Martínez (Coordinadora del Cortometraje Español), seguida de un coloquio con el público y los directores/equipos. Incluye:\n\n1. 21 de octubre (Joel Cánovas, 19'): el líder de un equipo policial de fuerzas especiales acude a un teatro tras un tiroteo masivo temiendo que su hijo esté dentro.\n\n2. Videoclub 2001 (Guillermo Polo, 16'): en el otoño de 2005, una joven rebelde hereda el videoclub de su padre y lucha por salvarlo para su familia y su barrio.\n\n3. Montecarlo 67 (Rubén Guindo, 20'): en el festival de televisión de 1967, Chicho Ibáñez Serrador y Pilar Miró animan a un joven Steven Spielberg tras no ganar un premio.\n\n4. Una vocal (Polo Menárguez, 14'): madre e hija afrontan recuerdos y tensiones en la sala de espera de un anatómico forense antes de reconocer al hombre que les destrozó la vida.\n\n5. In memoriam (Teresa Bellón, César F. Calvillo, 17'): una actriz de 40 años en plena crisis acude a la Academia de Cine para saber si saldría en el In Memoriam de los Goya si muriera.",
        "screenings": [
            {
                "cinema": "mk2 Palacio de Hielo",
                "date": "2026-12-14",
                "time": "20:00",
                "version": "Coloquio y análisis con el público y los directores/equipos"
            }
        ]
    },
    {
        "id": "sesion-bugsploitation-the-bees-creepies-1978-2004",
        "title": "Sesión BUGSPLOITATION (\"The Bees\" + \"Creepies\")",
        "originalTitle": "The Bees + Creepies",
        "poster": "images/sesion-bugsploitation-the-bees-creepies-1978-2004.jpg",
        "director": "Varios autores (Alfredo Zacarías, Jeff Leroy)",
        "cast": [
            "John Saxon",
            "John Carradine",
            "Angel Tompkins",
            "Claudio Brook",
            "Alicia Encinas",
            "Lisa Jay",
            "Jeff Ryan",
            "Phoebe Dollar",
            "Calley Edmunds",
            "Ron Jeremy",
            "Garrett Clancy",
            "Eric Flenner",
            "Joe De Angelis",
            "Corbin Timbrook"
        ],
        "year": "1978-2004",
        "duration": 200,
        "country": "México, Estados Unidos",
        "genres": [
            "Terror",
            "Ciencia ficción",
            "Thriller",
            "Serie B",
            "Insectos",
            "Arañas"
        ],
        "synopsis": "Sesión doble de terror entomológico que arranca con THE BEES (1978), la respuesta mexicana a El Enjambre con John Carradine y abejas que derriban aviones de archivo. La invasión continúa con CREEPIES (2004), una delirante película de arañas gigantes rodada en vídeo con marionetas, efectos digitales antediluvianos y maquetas pirotécnica.",
        "screenings": [
            {
                "cinema": "mk2 Palacio de Hielo",
                "date": "2027-02-06",
                "time": "11:30"
            }
        ]
    },
    {
        "id": "cortometrajes-disonancia-espejismos-cine-y-derechos-humanos-2026-2022-2025",
        "title": "Cortometrajes: Disonancia + Espejismos + Coloquio – Cine y Derechos Humanos 2026",
        "originalTitle": "Disonancia + Espejismos",
        "poster": "images/cortometrajes-disonancia-espejismos-cine-y-derechos-humanos-2026-2022-2025.jpg",
        "director": "Varios autores (Raquel Larrosa, Alfonso Palazón)",
        "cast": [],
        "year": "2022-2025",
        "duration": 59,
        "country": "España",
        "genres": [
            "Drama",
            "Documental",
            "Cortometraje"
        ],
        "synopsis": "Sesión del ciclo Cine y Derechos Humanos 2026 compuesta por dos cortometrajes y coloquio con el productor Rafa Linares y el director Alfonso Palazón. Incluye:\n\n1. Disonancia (Raquel Larrosa, 2025, 25'): documental sobre Fatimetu Bucharaya, mujer saharaui que en 2019 fundó SMAWT, una asociación de mujeres voluntarias dedicadas a detectar minas antipersonas en los campamentos de refugiados saharauis de Tinduf, Argelia.\n\n2. Espejismos (Alfonso Palazón, 2022): desde los alrededores de un lugar desconocido, varios refugiados especialmente vulnerables comparten sus vivencias, sus antiguos hogares, sus sueños y sus proyectos incumplidos.",
        "screenings": [
            {
                "cinema": "Sala Berlanga",
                "date": "2026-12-15",
                "time": "19:30",
                "version": "Coloquio con Rafa Linares (productor) y Alfonso Palazón (director)"
            }
        ]
    },
    {
        "id": "positivo-25-2026",
        "title": "Positivo +25 con Coloquio – Cine y Derechos Humanos 2026",
        "originalTitle": "Positivo +25",
        "poster": "images/positivo-25-2026.jpg",
        "director": "Pilar García Elegido",
        "cast": [
            "Josep Maria Tomàs"
        ],
        "year": 2026,
        "duration": 92,
        "country": "España",
        "genres": [
            "Documental"
        ],
        "synopsis": "Documental sobre la memoria del VIH y el derecho a la salud.",
        "screenings": [
            {
                "cinema": "Sala Berlanga",
                "date": "2026-12-16",
                "time": "19:00",
                "version": "Coloquio con Pilar García Elegido (directora) y Josep Maria Tomàs (protagonista)"
            }
        ]
    },
    {
        "id": "leviticus-2026",
        "title": "Leviticus",
        "originalTitle": "Leviticus",
        "poster": "images/leviticus-2026.jpg",
        "director": "Adrian Chiarella",
        "cast": [
            "Joe Bird",
            "Stacy Clausen",
            "Mia Wasikowska",
            "Jeremy Blewitt",
            "Ewen Leslie",
            "Davida McKenzie",
            "Rose Flanagan",
            "Julia Grace",
            "Edwina Wren",
            "Nicholas Hope",
            "Tyallah Bullock"
        ],
        "year": 2026,
        "duration": 86,
        "country": "Australia",
        "genres": [
            "Terror",
            "Fantástico",
            "Thriller",
            "Romance",
            "Sobrenatural",
            "Adolescencia",
            "Homosexualidad",
            "Thriller psicológico"
        ],
        "synopsis": "Dos adolescentes deben escapar de un ente violento que adopta la forma de la persona que más desean: el uno al otro.",
        "screenings": []
    },
    {
        "id": "bad-apples-2025",
        "title": "Bad Apples",
        "originalTitle": "Bad Apples",
        "poster": "images/bad-apples-2025.jpg",
        "director": "Jonatan Etzler",
        "cast": [
            "Saoirse Ronan",
            "Eddie Waller",
            "Nia Brown",
            "Jacob Anderson",
            "Rakie Ayola",
            "Robert Emms",
            "Sean Gilder",
            "Jack Ashton",
            "Kerry Howard",
            "Jaye Jacobs",
            "Kirris Riviere",
            "Reena Dusila",
            "Joanna van Kampen",
            "Dorian Simpson",
            "Martin Carroll"
        ],
        "year": 2025,
        "duration": 99,
        "country": "Reino Unido",
        "genres": [
            "Thriller",
            "Comedia",
            "Drama",
            "Comedia negra",
            "Enseñanza",
            "Colegios & Universidad"
        ],
        "synopsis": "Maria, una maestra de primaria que se esfuerza por motivar a los niños de su clase, se ve obstaculizada por un alumno rebelde y caótico. Con su carrera en juego y el comportamiento del niño volviéndose incontrolable, toma una serie de malas decisiones que la llevan a llevarse accidentalmente a esta 'manzana podrida' a su casa y encerrarlo allí. Maria intenta desesperadamente rectificar, pero cuando la clase empieza a prosperar y tanto el personal docente como los padres se muestran encantados con la mejoría, se encuentra en una situación sumamente complicada.",
        "screenings": [
            {
                "cinema": "Sala Equis",
                "date": "2026-12-16",
                "time": "19:30"
            }
        ]
    },
    {
        "id": "el-activista-2025",
        "title": "El activista",
        "originalTitle": "Aktyvistas",
        "poster": "images/el-activista-2025.jpg",
        "director": "Romas Zabarauskas",
        "cast": [
            "Robertas Petraitis",
            "Gumuliauskas Vaclovas",
            "Simas Kuliesius",
            "Tekle Baroti",
            "Elvinas Juodkazis",
            "Redita Dominaityte",
            "Lukas Malinauskas",
            "Karolis Kasperavicius",
            "Elzbieta Latenaite",
            "Gintautas Bejeris",
            "Denisas Kolomyckis",
            "Vidmantas Fijalkauskas",
            "Ausra Stukyte",
            "Tauras Cizas"
        ],
        "year": 2025,
        "duration": 94,
        "country": "Lituania",
        "genres": [
            "Thriller",
            "Nazismo",
            "Homosexualidad",
            "Infiltrados"
        ],
        "synopsis": "Cuando Deividas, un activista LGBTQ+ que organiza el primer Pride de Kaunas, es brutalmente asesinado, su novio Andrius decide investigar por su cuenta ante la indiferencia de la policía y de la sociedad. Para descubrir al culpable, se infiltra en un grupo neonazi radical y se adentra en un entorno marcado por el odio, la violencia y la homofobia. A medida que se acerca a la verdad, la línea entre la búsqueda de justicia y el deseo de venganza comienza a desdibujarse.",
        "screenings": []
    },
    {
        "id": "2046-2004",
        "title": "2046",
        "originalTitle": "2046",
        "poster": "images/2046-2004.jpg",
        "director": "Wong Kar-Wai",
        "cast": [
            "Faye Wong",
            "Gong Li",
            "Takuya Kimura",
            "Tony Leung Chiu-Wai",
            "Zhang Ziyi"
        ],
        "year": 2004,
        "duration": 128,
        "country": "Hong Kong",
        "genres": [
            "Drama",
            "Romance"
        ],
        "synopsis": "Un escritor que creía escribir sobre el futuro, en realidad estaba escribiendo sobre el pasado. En su novela, un misterioso tren salía de cuando en cuando con dirección al año 2046. Todos los que subían a él lo hacían con el mismo propósito: recobrar los recuerdos perdidos. Se decía que en 2046 nada cambiaba. Nadie sabía a ciencia cierta si eso era verdad, porque ninguno de los que viajaron regresó jamás. Con una excepción. Él estuvo allí. Se marchó voluntariamente. Quería cambiar.",
        "screenings": [
            {
                "cinema": "Cines Embajadores",
                "date": "2026-12-10",
                "time": "22:35",
                "version": "Embajadores Río"
            }
        ]
    },
    {
        "id": "la-tumba-de-las-luciernagas-1988",
        "title": "La tumba de las luciérnagas",
        "originalTitle": "Hotaru no Haka",
        "poster": "images/la-tumba-de-las-luciernagas-1988.jpg",
        "director": "Isao Takahata",
        "cast": [],
        "year": 1988,
        "duration": 93,
        "country": "Japón",
        "genres": [
            "Animación",
            "Drama",
            "Bélico",
            "II Guerra Mundial",
            "Infancia",
            "Familia",
            "Animación para adultos",
            "Película de culto"
        ],
        "synopsis": "Segunda Guerra Mundial (1939-1945). Seita y Setsuko son hijos de un oficial de la marina japonesa que viven en Kobe. Un día, durante un bombardeo, no consiguen llegar a tiempo al búnker donde su madre los espera. Cuando después buscan a su madre, la encuentran malherida en la escuela, que ha sido convertida en un hospital de urgencia.",
        "screenings": [
            {
                "cinema": "Cines Embajadores",
                "date": "2026-12-10",
                "time": "22:30",
                "version": "Embajadores Río"
            }
        ]
    },
    {
        "id": "the-holiday-vacaciones-2006",
        "title": "The Holiday (Vacaciones)",
        "originalTitle": "The Holiday",
        "poster": "images/the-holiday-vacaciones-2006.jpg",
        "director": "Nancy Meyers",
        "cast": [
            "Cameron Diaz",
            "Kate Winslet",
            "Jude Law",
            "Jack Black",
            "Eli Wallach",
            "Edward Burns",
            "Rufus Sewell",
            "Miffy Englefield",
            "Emma Pritchard",
            "Sarah Parish",
            "Shannyn Sossamon",
            "Bill Macy",
            "Shelley Berman",
            "Kathryn Hahn",
            "John Krasinski"
        ],
        "year": 2006,
        "duration": 138,
        "country": "Estados Unidos",
        "genres": [
            "Romance",
            "Comedia",
            "Comedia romántica",
            "Navidad"
        ],
        "synopsis": "Amanda Woods, una chica americana que posee una próspera agencia de publicidad especializada en trailers de películas, vive en el sur de California y acaba de romper con su novio. Por su parte, Iris Simpkins, redactora de la popular columna de bodas para el London Daily Telegraph, vive en una encantadora casa de campo en Inglaterra y sus relaciones con los hombres tampoco son fáciles. A través de internet llegan a un acuerdo para intercambiarse sus respectivas viviendas durante las Navidades.",
        "screenings": [
            {
                "cinema": "Cines Embajadores",
                "date": "2026-12-11",
                "time": "19:30",
                "version": "Presentación con Sara Ruizo - Embajadores Río"
            },
            {
                "cinema": "Cines Embajadores",
                "date": "2026-12-12",
                "time": "22:35"
            },
            {
                "cinema": "Cines Embajadores",
                "date": "2026-12-13",
                "time": "22:30"
            }
        ]
    },
    {
        "id": "excalibur-1981",
        "title": "Excalibur",
        "originalTitle": "Excalibur",
        "poster": "images/excalibur-1981.jpg",
        "director": "John Boorman",
        "cast": [
            "Nicol Williamson",
            "Nigel Terry",
            "Cherie Lunghi",
            "Nicholas Clay",
            "Helen Mirren",
            "Paul Geoffrey",
            "Gabriel Byrne",
            "Robert Addie",
            "Liam Neeson",
            "Patrick Stewart",
            "Clive Swift",
            "Niall O'Brien",
            "Corin Redgrave",
            "Keith Buckley",
            "Charley Boorman",
            "Ciarán Hinds"
        ],
        "year": 1981,
        "duration": 140,
        "country": "Reino Unido",
        "genres": [
            "Aventuras",
            "Fantástico",
            "Drama",
            "Fantasía medieval",
            "Espada y brujería"
        ],
        "synopsis": "Tras una larga y cruenta guerra, Uther Pendragon le ruega al mago Merlín que le ayude a seducir a la esposa de su nuevo aliado, el Duque de Cornwall. Merlín accede, pero a condición de que el fruto de esa unión le sea entregado. Esa misma noche, es concebido Arturo. Dieciocho años después, los nobles de un reino cuyo trono está vacante intentan apoderarse de Excalibur, la espada mágica que está incrustada en una piedra desde la muerte de Uther.",
        "screenings": [
            {
                "cinema": "Cines Embajadores",
                "date": "2026-12-13",
                "time": "11:45",
                "version": "Presentación + proyección + coloquio - Embajadores Río"
            }
        ]
    },
    {
        "id": "los-que-se-quedan-2023",
        "title": "Los que se quedan",
        "originalTitle": "The Holdovers",
        "poster": "images/los-que-se-quedan-2023.jpg",
        "director": "Alexander Payne",
        "cast": [
            "Paul Giamatti",
            "Dominic Sessa",
            "Da'Vine Joy Randolph",
            "Carrie Preston",
            "Gillian Vigman",
            "Tate Donovan",
            "Michael Malvesti",
            "Pamela Jayne Morgan",
            "Greg Chopoorian",
            "Dustin Tucker",
            "Ian Lyons",
            "Bill Mootos",
            "Howard Breslau",
            "Osmani Rodriguez",
            "Jon DiVito"
        ],
        "year": 2023,
        "duration": 130,
        "country": "Estados Unidos",
        "genres": [
            "Comedia",
            "Drama",
            "Comedia dramática",
            "Años 70",
            "Navidad",
            "Colegios & Universidad",
            "Enseñanza",
            "Amistad"
        ],
        "synopsis": "Paul Hunham, un profesor cascarrabias de un prestigioso colegio americano, se ve obligado a permanecer en el campus durante las vacaciones de Navidad para velar por un puñado de estudiantes que no tienen a dónde ir. Contra todo pronóstico, la convivencia le llevará a forjar un insólito vínculo con uno de ellos, un inteligente y problemático muchacho con sus propios traumas, y con la jefa de cocina de la escuela, que acaba de perder un hijo en Vietnam.",
        "screenings": [
            {
                "cinema": "Cines Embajadores",
                "date": "2026-12-21",
                "time": "20:00",
                "version": "Presentación con Albanta San Román - Embajadores Río"
            }
        ]
    },
    {
        "id": "la-gran-familia-1962",
        "title": "La gran familia",
        "originalTitle": "La gran familia",
        "poster": "images/la-gran-familia-1962.jpg",
        "director": "Fernando Palacios",
        "cast": [
            "Alberto Closas",
            "Amparo Soler Leal",
            "José Isbert",
            "José Luis López Vázquez",
            "Paula Martel",
            "María José Alfonso",
            "Jaime Blanch",
            "Pedro Mari Sánchez",
            "Carlos Piñar",
            "Chonette Laurent",
            "Mircha Carven",
            "Francisco Martínez Ligero",
            "Manuel Martínez Ligero",
            "Conchita Rodríguez del Valle",
            "Oscar Lowy"
        ],
        "year": 1962,
        "duration": 104,
        "country": "España",
        "genres": [
            "Comedia",
            "Drama",
            "Familia",
            "Navidad",
            "Cine familiar"
        ],
        "synopsis": "Carlos (Alberto Closas) y Mercedes (Amparo Soler Leal) son padres de quince hijos de diferentes edades. Todos ellos viven junto con el abuelo (José Isbert) y dependen del trabajo de Carlos -aparejador pluriempleado- como único sustento de la familia, lo que los sitúa en constantes apuros económicos. A menudo también cuentan con la ayuda del padrino (José Luis López Vázquez), pastelero de profesión. A través de distintos episodios, se nos narra la vida cotidiana de esta gran familia numerosa: una jornada habitual y completa del clan; la primera comunión de dos de los hijos; los exámenes finales y las notas; las vacaciones en la Costa Dorada, época propicia para los romances veraniegos, y la llegada de la Navidad y sus días de celebraciones en familia.",
        "screenings": [
            {
                "cinema": "Cines Embajadores",
                "date": "2026-12-22",
                "time": "18:00",
                "version": "Embajadores Río"
            }
        ]
    },
    {
        "id": "carol-2015",
        "title": "Carol",
        "originalTitle": "Carol",
        "poster": "images/carol-2015.jpg",
        "director": "Todd Haynes",
        "cast": [
            "Cate Blanchett",
            "Rooney Mara",
            "Sarah Paulson",
            "Kyle Chandler",
            "Jake Lacy",
            "Cory Michael Smith",
            "Carrie Brownstein",
            "John Magaro",
            "Kevin Crowley",
            "Ryan Wesley Gilreath",
            "Trent Rowland",
            "Jim Dougherty",
            "Douglas Scott Sorenson",
            "Nik Pajic"
        ],
        "year": 2015,
        "duration": 118,
        "country": "Reino Unido",
        "genres": [
            "Romance",
            "Drama",
            "Años 50",
            "Homosexualidad",
            "Drama romántico",
            "Melodrama",
            "Nochevieja / Año nuevo"
        ],
        "synopsis": "Nueva York, años 50. Therese Belivet (Rooney Mara), una joven dependienta de una tienda de Manhattan que sueña con una vida mejor, conoce un día a Carol Aird (Cate Blanchett), una mujer elegante y sofisticada que se encuentra atrapada en un matrimonio infeliz. Entre ellas surge una atracción inmediata, cada vez más intensa y profunda, que cambiará sus vidas para siempre.",
        "screenings": [
            {
                "cinema": "Cines Embajadores",
                "date": "2026-12-28",
                "time": "20:00",
                "version": "Embajadores Río"
            }
        ]
    },
    {
        "id": "marichi-tukulpan-2024",
        "title": "Marichi Tukulpan",
        "originalTitle": "Marichi Tukulpan",
        "poster": "images/marichi-tukulpan-2024.jpg",
        "director": "Paula Rodríguez Sickert",
        "cast": [
            "Margarita Canío Llanquinao"
        ],
        "year": 2024,
        "duration": 93,
        "country": "Chile, Argentina",
        "genres": [
            "Documental",
            "Historia"
        ],
        "synopsis": "Margarita Canío Llanquinao, una joven académica mapuche, descubre en un archivo en Berlín los testimonios de prisioneros mapuche expulsados de sus territorios durante las invasiones militares que fundaron Argentina y Chile. Conmovida por el descubrimiento, emprende un viaje para seguir las rutas de deportación de sus antepasados.",
        "screenings": []
    },
    {
        "id": "el-seductor-1971",
        "title": "El seductor",
        "originalTitle": "The Beguiled",
        "poster": "images/el-seductor-1971.jpg",
        "director": "Don Siegel",
        "cast": [
            "Clint Eastwood",
            "Geraldine Page",
            "Jo Ann Harris",
            "Elizabeth Hartman",
            "Mae Mercer",
            "Pamelyn Ferdin",
            "Melody Thomas Scott",
            "Peggy Drier",
            "Pattye Mattick"
        ],
        "year": 1971,
        "duration": 109,
        "country": "Estados Unidos",
        "genres": [
            "Drama",
            "Thriller",
            "Intriga",
            "Guerra de Secesión",
            "Thriller psicológico"
        ],
        "synopsis": "Durante la Guerra de Secesión, un soldado de la Unión, John McBurney, es rescatado por una joven, Amy, que vive en un internado sureño de señoritas ubicado en el campo. La directora de la residencia, Martha, decidirá no denunciarlo porque está gravemente herido y necesita cuidados. Las mujeres se sentirán atraídos por el recién llegado, que a la vez que va recuperándose irá seduciendo a sus salvadoras con engaños y promesas.",
        "screenings": [
            {
                "cinema": "Cine Doré",
                "date": "2026-12-26",
                "time": "20:30"
            }
        ]
    },
    {
        "id": "tierra-y-libertad-1995",
        "title": "Tierra y libertad",
        "originalTitle": "Land and Freedom",
        "poster": "images/tierra-y-libertad-1995.jpg",
        "director": "Ken Loach",
        "cast": [
            "Ian Hart",
            "Icíar Bollaín",
            "Rosana Pastor",
            "Tom Gilroy",
            "Marc Martínez",
            "Frédéric Pierrot",
            "Sergi Calleja",
            "Raffaele Cantatore",
            "Pascal Demolon",
            "Paul Laverty",
            "Josep Magen",
            "Jürgen Müller"
        ],
        "year": 1995,
        "duration": 110,
        "country": "Reino Unido",
        "genres": [
            "Bélico",
            "Drama",
            "Guerra Civil Española",
            "Histórico"
        ],
        "synopsis": "Un obrero comunista de Liverpool viaja a España para combatir junto a la República durante la Guerra Civil y acaba enfrentándose no solo al fascismo, sino también a las fracturas internas del propio bando antifranquista.",
        "screenings": []
    },
    {
        "id": "aurora-de-esperanza-1937",
        "title": "Aurora de esperanza",
        "originalTitle": "Aurora de esperanza",
        "poster": "images/aurora-de-esperanza-1937.jpg",
        "director": "Antonio Sau",
        "cast": [
            "Félix de Pomés",
            "Enriqueta Soler",
            "Ana María Campoy",
            "Román González “Chispita”",
            "Pilar Torres",
            "Modesto Cid",
            "Juana Mansó",
            "Gabriel Arbonies",
            "Charlie Rivel"
        ],
        "year": 1937,
        "duration": 60,
        "country": "España",
        "genres": [
            "Drama",
            "Bélico",
            "Drama social"
        ],
        "synopsis": "Juan, obrero barcelonés, vuelve de vacaciones con su familia y descubre que ha perdido el trabajo. Agobiado por la miseria, envía a su mujer y sus hijos al pueblo y encabeza una marcha del hambre de parados. En pleno camino estalla la sublevación de julio de 1936 y los manifestantes se suman a la defensa de la República.",
        "screenings": [
            {
                "cinema": "Cine Doré",
                "date": "2026-12-18",
                "time": "19:00"
            }
        ]
    },
    {
        "id": "por-un-punado-de-dolares-1964",
        "title": "Por un puñado de dólares",
        "originalTitle": "Per un pugno di dollari",
        "poster": "images/por-un-punado-de-dolares-1964.jpg",
        "director": "Sergio Leone",
        "cast": [
            "Clint Eastwood",
            "Gian Maria Volontè",
            "Marianne Koch",
            "Wolfgang Lukschy",
            "Sieghardt Rupp",
            "Joseph Egger",
            "Antonio Prieto",
            "José Calvo",
            "Margarita Lozano",
            "Daniel Martín",
            "Benito Stefanelli",
            "Mario Brega",
            "Bruno Carotenuto",
            "Aldo Sambrell",
            "Raf Baldassarre",
            "Luis Barboo"
        ],
        "year": 1964,
        "duration": 95,
        "country": "Italia, España, Alemania",
        "genres": [
            "Western",
            "Spaghetti Western",
            "Remake"
        ],
        "synopsis": "Un forastero sin nombre llega al polvoriento y fronterizo pueblo de San Miguel. Ahí descubre una fuerte rivalidad entre el clan de los Rojos y el de los Baxter. El recién llegado se pondrá de parte de los Rojos, pero secretamente ayudará también a los Baxter, en una estrategia para limpiar el lugar de indeseables y salir personalmente beneficiado con un puñado de dólares.",
        "screenings": []
    },
    {
        "id": "las-bicicletas-son-para-el-verano-1984",
        "title": "Las bicicletas son para el verano",
        "originalTitle": "Las bicicletas son para el verano",
        "poster": "images/las-bicicletas-son-para-el-verano-1984.jpg",
        "director": "Jaime Chávarri",
        "cast": [
            "Amparo Soler Leal",
            "Agustín González",
            "Victoria Abril",
            "Alicia Hermida",
            "Gabino Diego",
            "Marisa Paredes",
            "Patricia Adriani",
            "Aurora Redondo",
            "Laura del Sol",
            "Emilio Gutiérrez Caba",
            "Carlos Tristancho",
            "Guillermo Marín",
            "Miguel Rellán",
            "Jorge de Juan"
        ],
        "year": 1984,
        "duration": 100,
        "country": "España",
        "genres": [
            "Drama",
            "Guerra Civil Española",
            "Años 30"
        ],
        "synopsis": "En vísperas de la guerra civil española en Madrid, Luisito, el hijo adolescente de Luis y Dolores, le pide a su padre que le compre una bicicleta para disfrutar y ligar con ella en verano, pero el padre decide aplazarlo, pues a Luisito le ha quedado la física. Por otra parte, la hermana mayor, Manolita, quiere ser actriz de teatro... Tras el alzamiento de los militares, Madrid queda en la zona republicana.",
        "screenings": [
            {
                "cinema": "Cine Doré",
                "date": "2026-12-17",
                "time": "17:30",
                "version": "Sesión acompañada del cortometraje:\n\n18 de julio nº2 (Arturo Ruiz Castillo, 1936, 15'): documental sobre la vida en Madrid en los primeros meses de la guerra. La película habla de una ciudad que sigue su ritmo y apoya con entusiasmo el esfuerzo de guerra.\n\nDuración total de la sesión: 115'"
            }
        ]
    },
    {
        "id": "la-muerte-tenia-un-precio-1965",
        "title": "La muerte tenía un precio",
        "originalTitle": "Per qualche dollaro in più",
        "poster": "images/la-muerte-tenia-un-precio-1965.jpg",
        "director": "Sergio Leone",
        "cast": [
            "Clint Eastwood",
            "Lee Van Cleef",
            "Gian Maria Volontè",
            "Mara Krupp",
            "Luigi Pistilli",
            "Klaus Kinski",
            "Joseph Egger",
            "Panos Papadopulos",
            "Benito Stefanelli",
            "Roberto Camardiel",
            "Aldo Sambrell",
            "Luis Rodríguez",
            "Tomás Blanco",
            "Lorenzo Robledo",
            "Dante Maggio",
            "Sergio Mendizábal"
        ],
        "year": 1965,
        "duration": 130,
        "country": "Italia, España, Alemania",
        "genres": [
            "Western",
            "Spaghetti Western",
            "Venganza",
            "Película de culto"
        ],
        "synopsis": "Dos cazarrecompensas, conocidos como Manco y el Coronel Douglas Mortimer, aúnan sus fuerzas para capturar a Indio, un despiadado criminal que ha huido de prisión y que junto a su banda de sanguinarios esbirros se propone atracar el banco de El Paso para hacerse con un botín de casi un millón de dólares.",
        "screenings": []
    },
    {
        "id": "le-pere-noel-est-une-ordure-1982",
        "title": "Le Père Noël est une ordure",
        "originalTitle": "Le Père Noël est une ordure",
        "poster": "images/le-pere-noel-est-une-ordure-1982.jpg",
        "director": "Jean-Marie Poiré",
        "cast": [
            "Thierry Lhermitte",
            "Anémone",
            "Marie-Anne Chazel",
            "Gérard Jugnot",
            "Christian Clavier",
            "Josiane Balasko",
            "Bruno Moynot"
        ],
        "year": 1982,
        "duration": 88,
        "country": "Francia",
        "genres": [
            "Comedia",
            "Navidad"
        ],
        "synopsis": "Nochebuena en París. Pierre y Thérèse, voluntarios de un teléfono de ayuda a personas en apuros, ven cómo su guardia se llena de visitantes indeseados: una embarazada desvalida, su novio violento disfrazado de Papá Noel y un travesti deprimido. La noche degenera en un caos que acaba con un cadáver del que hay que deshacerse.",
        "screenings": []
    },
    {
        "id": "la-hora-de-los-valientes-1998",
        "title": "La hora de los valientes",
        "originalTitle": "La hora de los valientes",
        "poster": "images/la-hora-de-los-valientes-1998.jpg",
        "director": "Antonio Mercero",
        "cast": [
            "Gabino Diego",
            "Leonor Watling",
            "Adriana Ozores",
            "Luis Cuenca",
            "Héctor Colomé",
            "Javier Bódalo",
            "Ramón Langa",
            "Ramón Agirre",
            "Aten Soria",
            "Juan José Otegui",
            "Josep Maria Pou",
            "Carlos Kaniowsky",
            "Marisol Ayuso",
            "Txema Blasco",
            "Mariano Venancio"
        ],
        "year": 1998,
        "duration": 113,
        "country": "España",
        "genres": [
            "Drama",
            "Guerra Civil Española",
            "Pintura"
        ],
        "synopsis": "Al inicio de la Guerra Civil Española los cuadros del Museo del Prado son enviados a Valencia. Sin embargo, Manuel, un celador de la pinacoteca, encontrará un retrato de Goya extraviado y se lo llevará a su casa para conservarlo de la barbarie, una custodia en la que se jugará la vida, al tiempo que dará cobijo también a una joven desesperada, Carmen, cuya familia ha muerto en los bombardeos.",
        "screenings": [
            {
                "cinema": "Cine Doré",
                "date": "2026-12-22",
                "time": "20:30",
                "version": "Sesión acompañada de los cortometrajes:\n\n1. Defensa de Madrid 1 (Ángel Villatoro, 1936, 12'): la actriz Montserrat Blanch, vestida de \"maja\", recita una arenga patriótica invitando a los madrileños a emular los gloriosos hechos del 2 de mayo de 1808.\n\n2. Defensa de Madrid 2 (Ángel Villatoro, 1937, 10'): tras unas imágenes aéreas de Madrid, parcialmente rodadas sobre una maqueta, la locución presenta una asamblea de vecinos, en un pueblo de los alrededores de Madrid, en la que los agitadores plantean la necesidad de abandonar la zona ante el avance de las fuerzas nacionalistas.\n\nDuración total de la sesión: 135'"
            }
        ]
    },
    {
        "id": "el-bueno-el-feo-y-el-malo-1966",
        "title": "El bueno, el feo y el malo",
        "originalTitle": "Il buono, il brutto, il cattivo",
        "poster": "images/el-bueno-el-feo-y-el-malo-1966.jpg",
        "director": "Sergio Leone",
        "cast": [
            "Clint Eastwood",
            "Lee Van Cleef",
            "Eli Wallach",
            "Aldo Giuffrè",
            "Rada Rassimov",
            "Mario Brega",
            "Luigi Pistilli",
            "Aldo Sambrell",
            "Enzo Petito",
            "Claudio Scarchilli",
            "Al Mulock",
            "John Bartha",
            "Livio Lorenzon",
            "Antonio Molino Rojo",
            "Sandro Scarchilli",
            "Chelo Alonso",
            "Elsa Zabala"
        ],
        "year": 1966,
        "duration": 162,
        "country": "Italia, España, Alemania",
        "genres": [
            "Western",
            "Spaghetti Western",
            "Guerra de Secesión",
            "Película de culto"
        ],
        "synopsis": "En tiempos de la Guerra de Secesión. tres cazadores de recompensan acaban uniéndose, por necesidad y en una alianza inestable, con el fin de encontrar un formidable botín de oro enterrado en un cementerio desconocido.",
        "screenings": [
            {
                "cinema": "Cine Doré",
                "date": "2026-12-17",
                "time": "20:00"
            }
        ]
    },
    {
        "id": "el-hombre-robado-2007",
        "title": "El hombre robado",
        "originalTitle": "El hombre robado",
        "poster": "images/el-hombre-robado-2007.jpg",
        "director": "Matías Piñeiro",
        "cast": [
            "María Villar",
            "Romina Paula",
            "Ana Cambre",
            "Francisco García Faure",
            "Daniel Gilman Calderón",
            "Sabrina Korn",
            "Nicolas Malusardi",
            "Julia Martínez Rubio",
            "Alejandro Sirkin"
        ],
        "year": 2007,
        "duration": 91,
        "country": "Argentina",
        "genres": [
            "Drama"
        ],
        "synopsis": "El libro Campaña en el Ejército Grande de Domingo Faustino Sarmiento es la armadura de clave para esta fantasía sentimental que se organiza alrededor de Mercedes Montt, una joven argentina que trabaja de guía en el Museo de Arte Español Enrique Larreta, pero que ocupa sus ratos libres en la lectura apasionada de este texto sarmientino que aplica desprejuiciadamente a la vida sentimental y laboral de aquellos que la rodean: su pareja, Leandro López Jordán; su amiga, Leticia Lamadrid; el novio de su amiga, Andrés Rademil y la sospechada amiga del novio de la amiga, Clara Virasoro.\n\nDe esta manera, los complots son posibles; los sistemas casi perfectos y los enredos, entonces, probables.",
        "screenings": []
    },
    {
        "id": "el-amor-solfeando-1930",
        "title": "El amor solfeando",
        "originalTitle": "El amor solfeando",
        "poster": "images/el-amor-solfeando-1930.jpg",
        "director": "Robert Florey",
        "cast": [
            "Imperio Argentina",
            "Valentín Parera",
            "Alady",
            "Florelle",
            "Julia Lajos",
            "José Ortiz de Zárate",
            "Carlos San Martín",
            "Luis Torrecilla",
            "Lolo Trillo"
        ],
        "year": 1930,
        "duration": 67,
        "country": "España, Francia, Alemania",
        "genres": [
            "Comedia"
        ],
        "synopsis": "Sara es una mujer coqueta, casada, que mantiene una aventura con Fernando. En sus ausencias, le dice a su marido que va a ver al profesor de canto Ribera, que vive en el edificio. Y poco a poco ese “affaire” se entremezclará con varios líos amorosos y equívocos con otros vecinos implicados, como el portero de la finca, la vedette Lulú o diferentes estudiantes de canto.",
        "screenings": []
    },
    {
        "id": "la-lengua-de-las-mariposas-1999",
        "title": "La lengua de las mariposas",
        "originalTitle": "La lengua de las mariposas",
        "poster": "images/la-lengua-de-las-mariposas-1999.jpg",
        "director": "José Luis Cuerda",
        "cast": [
            "Fernando Fernán Gómez",
            "Manuel Lozano",
            "Uxía Blanco",
            "Gonzalo Uriarte",
            "Jesús Castejón",
            "Guillermo Toledo",
            "Celso Bugallo",
            "Tamar Novas",
            "Elena Fernández",
            "Alexis de los Santos",
            "Tatán",
            "Roberto Vidal Bolaño",
            "Celso Parada",
            "Antonio Lagares",
            "Milagros Jiménez"
        ],
        "year": 1999,
        "duration": 97,
        "country": "España",
        "genres": [
            "Drama",
            "Años 30",
            "Infancia",
            "Enseñanza",
            "Colegios & Universidad"
        ],
        "synopsis": "España, 1936. Moncho es un niño dulce y bueno, de sonrisa tímida, que se encuentra marginado en la escuela. Encontrará, sin embargo, la tutela del sabio Don Gregorio, su profesor, que le abrirá los ojos a la belleza y le enseñará a disfrutar de los misterios de la naturaleza y la complejidad de la vida.",
        "screenings": [
            {
                "cinema": "Cine Doré",
                "date": "2026-12-16",
                "time": "19:00",
                "version": "Sesión acompañada del cortometraje:\n\nLa república protege a sus niños (1938, España, DCP, B/N, 11'): el Ministerio de Instrucción Pública y Sanidad del gobierno republicano realiza este documental sobre el cuidado a los hijos de los caídos en combate y los detalles sobre su estancia en la residencia infantil 'Santiago Rusiñol'.\n\nDuración total de la sesión: 108'"
            }
        ]
    },
    {
        "id": "mala-junta-2016",
        "title": "Mala junta",
        "originalTitle": "Mala junta",
        "poster": "images/mala-junta-2016.jpg",
        "director": "Claudia Huaiquimilla",
        "cast": [
            "Francisco Pérez-Bannen",
            "Francisca Gavilán",
            "Ariel Mateluna",
            "Sebastián Ayala",
            "Rosa Ramírez",
            "Andrew Bargsted"
        ],
        "year": 2016,
        "duration": 89,
        "country": "Chile",
        "genres": [
            "Drama",
            "Adolescencia"
        ],
        "synopsis": "Cuando Tano reincide en un delito es enviado a vivir con su padre al campo, donde se hace amigo de un tímido joven mapuche llamado Cheo. Un conflicto político y las turbulentas relaciones con sus padres los desafían a enfrentarse a los prejuicios con los que cargan en su complicada adolescencia.",
        "screenings": []
    },
    {
        "id": "angelina-o-el-honor-de-un-brigadier-1935",
        "title": "Angelina o el honor de un brigadier",
        "originalTitle": "Angelina o el honor de un brigadier",
        "poster": "images/angelina-o-el-honor-de-un-brigadier-1935.jpg",
        "director": "Louis King, Miguel de Zárraga",
        "cast": [
            "Rosita Díaz Gimeno",
            "José Crespo",
            "Enrique de Rosas",
            "Julio Peña",
            "Rina De Liguoro",
            "Juan Torena",
            "Andrés de Segurola",
            "Romualdo Tirado",
            "Ligia de Golconda",
            "Francisco Moreno",
            "José Peña"
        ],
        "year": 1935,
        "duration": 79,
        "country": "Estados Unidos",
        "genres": [
            "Comedia"
        ],
        "synopsis": "Madrid, 1880. La joven Angelina, prometida del formal Germán, se deja seducir por el apuesto Rodolfo y huye con él, arrojando sobre su familia una mancha imperdonable. El brigadier, guardián inflexible del honor familiar, sale con Germán en persecución de los amantes.",
        "screenings": [
            {
                "cinema": "Cine Doré",
                "date": "2026-12-11",
                "time": "19:00"
            }
        ]
    },
    {
        "id": "occidente-y-sabotaje-1962",
        "title": "Occidente y sabotaje",
        "originalTitle": "Occidente y sabotaje",
        "poster": "images/occidente-y-sabotaje-1962.jpg",
        "director": "Ana Mariscal",
        "cast": [
            "Tomás Blanco",
            "Fernando Cebrián",
            "Ana Mariscal",
            "George Rigaud",
            "Ángel del Pozo",
            "Manuel Zarzo",
            "Adriano Domínguez",
            "Venancio Muro"
        ],
        "year": 1962,
        "duration": 110,
        "country": "España",
        "genres": [
            "Drama"
        ],
        "synopsis": "Años 60. Ramón y Enrique son dos terroristas con un pasado republicano y afiliación en las Brigadas Internacionales. Llegarán a Madrid para llevar a cabo un atraco al Banco España e implicarse en actividades subversivas con la idea de desestabilizar el país. A medida que avanzan en sus planes se irán enfrentado a las fuerzas de seguridad.",
        "screenings": [
            {
                "cinema": "Cine Doré",
                "date": "2026-12-11",
                "time": "20:30",
                "version": "Copia restaurada por Filmoteca Española - Sesión precedida de presentación"
            },
            {
                "cinema": "Cine Doré",
                "date": "2026-12-29",
                "time": "20:30",
                "version": "Copia restaurada por Filmoteca Española - Sesión precedida de presentación"
            }
        ]
    },
    {
        "id": "pelisky-1999",
        "title": "Pelíšky",
        "originalTitle": "Pelíšky",
        "poster": "images/pelisky-1999.jpg",
        "director": "Jan Hřebejk",
        "cast": [
            "Michael Beran",
            "Miroslav Donutil",
            "Simona Stašová",
            "Jiří Kodet",
            "Emília Vášáryová",
            "Bolek Polívka",
            "Jaroslav Dušek",
            "Eva Holubová",
            "Kristýna Nováková"
        ],
        "year": 1999,
        "duration": 115,
        "country": "República Checa",
        "genres": [
            "Comedia",
            "Drama",
            "Comedia dramática"
        ],
        "synopsis": "La historia de dos familias vecinas de una casa en la Praga de la década de los 60. Las ideologías que defienden son contrarias, procomunistas o anticomunistas, y eso les mantiene en permanente conflicto. Además, los padres y los hijos están separados por un abismo emocional y social. Para unos los hijos son unos rebeldes y para otros los padres son simplemente idiotas.",
        "screenings": [
            {
                "cinema": "Cine Doré",
                "date": "2026-12-12",
                "time": "17:30"
            }
        ]
    },
    {
        "id": "romancero-marroqui-1939",
        "title": "Romancero marroquí",
        "originalTitle": "Romancero marroquí",
        "poster": "images/romancero-marroqui-1939.jpg",
        "director": "Carlos Velo, Enrique Domínguez Rodiño",
        "cast": [
            "Documental"
        ],
        "year": 1939,
        "duration": 102,
        "country": "España",
        "genres": [
            "Documental",
            "Guerra Civil Española"
        ],
        "synopsis": "Documental que recoge el espíritu y el trabajo cotidiano de la familia del campesino Aalami. El recorrido de éste por la zona en busca de trabajo, su contacto con la ciudad, los zocos, las fiestas, los pueblos nómadas, su aislamiento en el ejército, y su intervención en la Guerra Civil Española. Tiene la intención de rendir homenaje a la participación del pueblo marroquí al lado de las tropas franquistas durante la contienda española.",
        "screenings": [
            {
                "cinema": "Cine Doré",
                "date": "2026-12-12",
                "time": "19:00",
                "version": "Sesión acompañada del cortometraje:\n\n¡En pie la juventud! (por la independencia de España) (1937, España, 17'): documental producido durante la Guerra Civil Española por el bando republicano, con el fin de animar a la movilización a los jóvenes españoles para luchar frente al avance de las tropas nacionales.\n\nDuración total de la sesión: 119'"
            },
            {
                "cinema": "Cine Doré",
                "date": "2026-12-23",
                "time": "19:00",
                "version": "Sesión acompañada del cortometraje:\n\n¡En pie la juventud! (por la independencia de España) (1937, España, 17'): documental producido durante la Guerra Civil Española por el bando republicano, con el fin de animar a la movilización a los jóvenes españoles para luchar frente al avance de las tropas nacionales.\n\nDuración total de la sesión: 119'"
            }
        ]
    },
    {
        "id": "gipsy-queen-2019",
        "title": "Gipsy Queen",
        "originalTitle": "Gipsy Queen",
        "poster": "images/gipsy-queen-2019.jpg",
        "director": "Hüseyin Tabak",
        "cast": [
            "Alina Serban",
            "Tobias Moretti",
            "Irina Kurbanova",
            "Catrin Striebeck",
            "Sarah Carcamo Vallejos",
            "Aslan Yilmaz Tabak",
            "Aleksandar Jovanovic",
            "Sergiu Costache",
            "Sorin Mihai",
            "Jürgen Blin"
        ],
        "year": 2019,
        "duration": 113,
        "country": "Alemania, Austria",
        "genres": [
            "Drama",
            "Boxeo"
        ],
        "synopsis": "Alina, madre soltera romaní repudiada por su familia, vive en Hamburgo, en donde trata de sacar adelante a sus dos hijos. Descubrirá un ring en un sótano y conocerá a un antiguo boxeador, que le dejará entrenar para luchar y poder sacar adelante a su familia.",
        "screenings": [
            {
                "cinema": "Cine Doré",
                "date": "2026-12-12",
                "time": "20:30",
                "version": "Presentación a cargo de Ismael Cortés y coloquio moderado por María García Mayo"
            }
        ]
    },
    {
        "id": "naquerar-2026",
        "title": "Naquerar",
        "originalTitle": "Naquerar",
        "poster": "images/naquerar-2026.jpg",
        "director": "José Romero, Patricio Hidalgo",
        "cast": [
            "Documental"
        ],
        "year": 2026,
        "duration": 78,
        "country": "España",
        "genres": [
            "Documental",
            "Baile"
        ],
        "synopsis": "Documental dirigido por José Romero y Patricio Hidalgo que recupera la historia de Camelamos naquerar (“queremos hablar”, en lenguaje caló) a través de imágenes de archivo, testimonios y nuevas interpretaciones. Creada en 1976 por el poeta José Heredia Maya y el bailaor y coreógrafo Mario Maya, esta obra unió poesía, danza y música para denunciar la discriminación sufrida por el colectivo gitano y reclamar el reconocimiento de su identidad cultural.",
        "screenings": [
            {
                "cinema": "Cine Doré",
                "date": "2026-12-13",
                "time": "17:30",
                "version": "Sesión precedida de presentación a cargo de Ismael Cortés y de coloquio moderado por María García Mayo, con presencia del director José Romero"
            }
        ]
    },
    {
        "id": "mientras-dure-la-guerra-2019",
        "title": "Mientras dure la guerra",
        "originalTitle": "Mientras dure la guerra",
        "poster": "images/mientras-dure-la-guerra-2019.jpg",
        "director": "Alejandro Amenábar",
        "cast": [
            "Karra Elejalde",
            "Eduard Fernández",
            "Santi Prego",
            "Patricia López Arnaiz",
            "Inma Cuevas",
            "Nathalie Poza",
            "Luis Bermejo",
            "Mireia Rey",
            "Tito Valverde",
            "Luis Callejo",
            "Luis Zahera",
            "Carlos Serrano-Clark",
            "Ainhoa Santamaría",
            "Itziar Aizpuru",
            "Pep Tosar"
        ],
        "year": 2019,
        "duration": 107,
        "country": "España, Argentina",
        "genres": [
            "Drama",
            "Años 30",
            "Guerra Civil Española",
            "Franquismo"
        ],
        "synopsis": "Salamanca, verano de 1936. Miguel de Unamuno, rector de la universidad, apoya públicamente la sublevación militar con la esperanza de que ponga orden en el país, y el gobierno republicano lo destituye. La detención y el fusilamiento de amigos y colegas le harán replantearse su postura.",
        "screenings": [
            {
                "cinema": "Cine Doré",
                "date": "2026-12-13",
                "time": "20:30",
                "version": "Sesión acompañada del cortometraje:\n\nFranco en Salamanca I y II (1937, 11'): materiales producidos para su oferta a noticiarios extranjeros. La banda sonora consta nada más de sonido ambiente y diálogos, lo que indica que en la mezcla final se pondría la locución en el idioma concreto del país al que fueran finalmente destinadas las imágenes.\n\nExisten dos versiones muy similares de esta obra:\n\nLa versión I \"A los niños alemanes\" recoge la recepción al embajador alemán en Salamanca, Franco trabajando en su despacho habla a la cámara, y termina con un pequeño discurso de la niña Carmen Franco Polo \"Carmencita\", que acaba con la frase \"un beso a todos los niños del mundo\".\n\nLa versión II \"A los niños españoles\" incluye los planos de Franco trabajando en su despacho y su discurso hablando a cámara. Además, la niña \"Carmencita\" da un pequeño discurso, que termina, a diferencia de la versión I, con la frase: \"¡Viva España!\"."
            }
        ]
    },
    {
        "id": "el-perro-que-no-calla-2021",
        "title": "El perro que no calla",
        "originalTitle": "El perro que no calla",
        "poster": "images/el-perro-que-no-calla-2021.jpg",
        "director": "Ana Katz",
        "cast": [
            "Daniel Katz",
            "Valeria Lois",
            "Julieta Zylberberg",
            "Carlos Portaluppi",
            "Raquel Bank",
            "Facundo Gambandé",
            "Mirella Pascual"
        ],
        "year": 2021,
        "duration": 73,
        "country": "Argentina",
        "genres": [
            "Drama"
        ],
        "synopsis": "Sebastián es un diseñador gráfico de treinta y pico que vive en Buenos Aires junto a su perra Rita. Cuando la deja sola, Rita llora sin parar, provocando constantes quejas de los vecinos. Ante la imposibilidad de resolver el problema, Sebastián la lleva a la oficina, pero su jefa le plantea un ultimátum: el trabajo o la mascota. Sin dudarlo, elige a Rita y renuncia. Este gesto marca el inicio de un recorrido impredecible que lo llevará a reinventarse en diversos trabajos y lugares.",
        "screenings": [
            {
                "cinema": "Cine Doré",
                "date": "2026-12-15",
                "time": "19:00",
                "version": "Sesión acompañada del cortometraje:\n\nFragmentos desde el exilio (Pablo Martín Weber, 2018, Argentina, 24'): una dictadura intergaláctica envía a un Agente a La Tierra para estudiar a los humanos. Éste se radica en Córdoba, durante las elecciones del 2015. Juntando información descubre un misterioso secreto sobre los orígenes del Universo. El Agente se contacta con sus compañeros a espaldas de su gobierno poniendo en peligro su vida.\n\nDuración total de la sesión: 97'"
            }
        ]
    },
    {
        "id": "la-libertad-2001",
        "title": "La libertad",
        "originalTitle": "La libertad",
        "poster": "images/la-libertad-2001.jpg",
        "director": "Lisandro Alonso",
        "cast": [
            "Misael Saavedra",
            "Humberto Estrada",
            "Rafael Estrada",
            "Omar Didino",
            "Javier Didino"
        ],
        "year": 2001,
        "duration": 73,
        "country": "Argentina",
        "genres": [
            "Drama"
        ],
        "synopsis": "Misael es un hachero que vive en soledad en el monte pampeano. Su existencia transcurre con lo mínimo indispensable: tala árboles, prepara los troncos, los transporta para venderlos y vuelve a su campamento. Su rutina diaria incluye cazar para alimentarse, cocinar sobre el fuego y escuchar la radio, su único vínculo con el mundo exterior. Sin contacto con otras personas, su vida se desarrolla en un ciclo que se repite día tras día, en comunión silenciosa con la naturaleza que lo rodea.",
        "screenings": [
            {
                "cinema": "Cine Doré",
                "date": "2026-12-16",
                "time": "17:30",
                "version": "Sesión precedida de presentación a cargo de Cecilia Barrionuevo"
            }
        ]
    },
    {
        "id": "memorias-del-subdesarrollo-1968",
        "title": "Memorias del subdesarrollo",
        "originalTitle": "Memorias del subdesarrollo",
        "poster": "images/memorias-del-subdesarrollo-1968.jpg",
        "director": "Tomás Gutiérrez Alea",
        "cast": [
            "Sergio Corrieri",
            "Daisy Granados",
            "Eslinda Núñez",
            "Omar Valdés",
            "René de la Cruz",
            "Beatriz Ponchova",
            "Gilda Hernández",
            "Yolanda Farr",
            "Ofelia González"
        ],
        "year": 1968,
        "duration": 97,
        "country": "Cuba",
        "genres": [
            "Drama",
            "Revolución Cubana",
            "Drama psicológico"
        ],
        "synopsis": "Cuba, 1962. Sergio, un burgués intelectual, decide quedarse en Cuba cuando su familia se marcha al exilio en los Estados Unidos. Su inconsistencia ideológica lo mantiene como simple espectador de una sociedad convulsa. Se queda para observar, al margen de cualquier participación, los acontecimientos de la nueva realidad con una actitud irónica y crítica frente a estos. Perdido su antiguo mundo y ajeno a los grandes cambios de su entorno, atrapado, Sergio se siente bloqueado entre un pasado al que se niega y las transformaciones que no puede seguir.",
        "screenings": [
            {
                "cinema": "Cine Doré",
                "date": "2026-12-16",
                "time": "20:30",
                "version": "Sesión precedida de la presentación a cargo de Edmundo Desnoes, autor del libro 'Memorias del subdesarrollo' (1965). Sesión en colaboración con la Fondazione Cineteca di Bologna"
            },
            {
                "cinema": "Cine Doré",
                "date": "2026-12-26",
                "time": "19:00",
                "version": "Sesión precedida de la presentación a cargo de Edmundo Desnoes, autor del libro 'Memorias del subdesarrollo' (1965). Sesión en colaboración con la Fondazione Cineteca di Bologna"
            }
        ]
    },
    {
        "id": "bajo-sospecha-zokunentu-2022",
        "title": "Bajo sospecha: Zokunentu",
        "originalTitle": "Bajo sospecha: Zokunentu",
        "poster": "images/bajo-sospecha-zokunentu-2022.jpg",
        "director": "Daniel Díaz Oyarzún",
        "cast": [
            "Documental"
        ],
        "year": 2022,
        "duration": 68,
        "country": "Chile",
        "genres": [
            "Documental"
        ],
        "synopsis": "La figura de la “detención por sospecha” —una práctica que permitía a la policía detener a personas por su apariencia o comportamiento— llevó al artista Bernardo Oyarzún a autorretratarse como “delincuente”, reivindicando su apariencia indígena frente al racismo de la sociedad chilena. Su sobrino Daniel Díaz, aprendiz y heredero, nos guía a través de una reflexión íntima por la carrera de su tío, narrando en mapudungún el reencuentro con sus antepasados.",
        "screenings": [
            {
                "cinema": "Cine Doré",
                "date": "2026-12-17",
                "time": "19:00",
                "version": "Sesión acompañada de los cortometrajes:\n\n1. Regreso a la tierra (José Ancán, 1994, Chile, 25'): documental que aborda la construcción de la identidad de jóvenes mapuche nacidos en Santiago de Chile, cuyos padres les han ocultado su herencia indígena. La cinta trata el descubrimiento de la identidad mapuche y el conflicto de pertenecer a dos tradiciones culturales.\n\n2. Wüfko (Neyen Pailamilla, 2019, Chile, 3' 45''): en la deriva por el bosque nativo encontramos al wüfko, un pozo natural de agua cristalina, lugar de abundante humedad y verdor. En su orilla se enraíza un antiguo y grueso triwe (laurel). Aquí tiene origen el sueño de Gabriela, que nos da a conocer su profunda conexión con el territorio.\n\n3. Las quilas (Seba Calfuqueo, 2021, Chile, 2' 30''): la obra propone una relación del cuerpo humano con la quila, planta endógena del Wallmapu, hermafrodita y bisexual. Su florecimiento es sincrónico a otras quilas e indica el fin de su ciclo de vida. Las quilas fueron el muro que la naturaleza impuso para evitar la colonización del bosque nativo. Esta videoperformance desarticula las lógicas binarias que se han construido sobre la naturaleza y los cuerpos, viendo en la quila una potencia no binaria.\n\nDuración total de la sesión: 102'"
            }
        ]
    },
    {
        "id": "un-botin-de-500000-dolares-1974",
        "title": "Un botín de 500.000 dólares",
        "originalTitle": "Thunderbolt and Lightfoot",
        "poster": "images/un-botin-de-500000-dolares-1974.jpg",
        "director": "Michael Cimino",
        "cast": [
            "Clint Eastwood",
            "Jeff Bridges",
            "George Kennedy",
            "Geoffrey Lewis",
            "Gary Busey",
            "Catherine Bach",
            "Jack Dodson",
            "Dub Taylor",
            "Vic Tayback",
            "Roy Jenson"
        ],
        "year": 1974,
        "duration": 115,
        "country": "Estados Unidos",
        "genres": [
            "Acción",
            "Comedia",
            "Aventuras",
            "Crimen",
            "Road Movie",
            "Amistad",
            "Buddy Film",
            "Robos & Atracos"
        ],
        "synopsis": "John Doherty, denominado Thunderbolt, es un atracador retirado cuyos nervios de acero le convirtieron en un maestro de su oficio. Volverá a la acción asociándose con Lightfoot, un jovenzuelo guasón y vividor, con el que hace buenas migas. Se propondrán atracar el Banco de Montana y para eso formarán grupo con dos antiguos colegas de Thunderbolt, Red y Eddie.",
        "screenings": [
            {
                "cinema": "Cine Doré",
                "date": "2026-12-18",
                "time": "17:30"
            },
            {
                "cinema": "Cine Doré",
                "date": "2026-12-27",
                "time": "20:30"
            }
        ]
    },
    {
        "id": "que-es-el-cine-2026",
        "title": "¿Qué es el cine? (3 capítulos)",
        "originalTitle": "¿Qué es el cine?",
        "poster": "images/que-es-el-cine-2026.jpg",
        "director": "Alejandro G. Calvo, Verónica Melguizo",
        "cast": [
            "Alejandro G. Calvo"
        ],
        "year": 2026,
        "duration": 92,
        "country": "España",
        "genres": [
            "Documental",
            "Cine dentro del cine"
        ],
        "synopsis": "Una serie de videoensayos donde el crítico Alejandro G. Calvo indaga en las preguntas fundamentales del lenguaje cinematográfico para tratar de encontrar el valor de la imagen en el presente. Renunciando a la ortodoxia y al didactismo académico, la serie busca entender la importancia del cine a través de películas y directores clave. La serie se aleja de la crítica convencional para proponer una reflexión abierta y en construcción sobre la naturaleza de la emoción en el arte cinematográfico.\n\n“Es una forma de buscar, como si fuera un explorador, en la historia del cine, a través de la teoría crítica, a través del ensayo. Se trata de ir cosiendo películas y directores –que quizá no deberían estar juntos– formando lo que yo llamo cosmogonías. Siendo una carta de amor a la crítica de cine, lo que yo busco es generar cinefilia. Trato de llevar el discurso, el diálogo cinéfilo, a otros lugares que no sean los comunes.” (Alejandro G. Calvo)",
        "screenings": [
            {
                "cinema": "Cine Doré",
                "date": "2026-12-18",
                "time": "20:30",
                "version": "Presentación y coloquio a cargo de Alejandro G. Calvo y Verónica Melguizo"
            }
        ]
    },
    {
        "id": "santa-claus-conquista-a-los-marcianos-1964",
        "title": "Santa Claus conquista a los marcianos",
        "originalTitle": "Santa Claus Conquers the Martians",
        "poster": "images/santa-claus-conquista-a-los-marcianos-1964.jpg",
        "director": "Nicholas Webster",
        "cast": [
            "John Call",
            "Leonard Hicks",
            "Vincent Beck",
            "Bill McCutcheon",
            "Victor Stiles",
            "Pia Zadora",
            "Leila Martin",
            "Doris Rich",
            "Ned Wertimer"
        ],
        "year": 1964,
        "duration": 81,
        "country": "Estados Unidos",
        "genres": [
            "Ciencia ficción",
            "Comedia",
            "Extraterrestres",
            "Robots",
            "Navidad",
            "Serie B",
            "Película de culto"
        ],
        "synopsis": "En Marte, los niños viven apáticos y tristes, enganchados a las emisiones de la televisión terrestre. Para devolverles la alegría, el líder Kimar decide secuestrar a Santa Claus y a dos niños de la Tierra. Pero el malvado Voldar hará lo posible por sabotear la Navidad marciana.",
        "screenings": [
            {
                "cinema": "Cine Doré",
                "date": "2026-12-19",
                "time": "17:30"
            }
        ]
    },
    {
        "id": "el-libro-de-imagenes-2018",
        "title": "El libro de imágenes",
        "originalTitle": "Le Livre d'image",
        "poster": "images/el-libro-de-imagenes-2018.jpg",
        "director": "Jean-Luc Godard",
        "cast": [
            "Documental",
            "Jean-Luc Godard",
            "Anne-Marie Miéville",
            "Jean-Pierre Gos"
        ],
        "year": 2018,
        "duration": 88,
        "country": "Suiza, Francia",
        "genres": [
            "Documental",
            "Metraje encontrado",
            "Cine experimental"
        ],
        "synopsis": "Ensayo en cinco capítulos que ensambla fragmentos de películas, pinturas, noticiarios y textos. Sobre las imágenes, la voz del propio Godard reflexiona sobre la violencia, la guerra, la representación y la mirada occidental hacia el mundo árabe.",
        "screenings": [
            {
                "cinema": "Cine Doré",
                "date": "2026-12-19",
                "time": "19:00"
            },
            {
                "cinema": "Cine Doré",
                "date": "2026-12-30",
                "time": "20:30"
            }
        ]
    },
    {
        "id": "escalofrio-en-la-noche-1971",
        "title": "Escalofrío en la noche",
        "originalTitle": "Play Misty for Me",
        "poster": "images/escalofrio-en-la-noche-1971.jpg",
        "director": "Clint Eastwood",
        "cast": [
            "Clint Eastwood",
            "Jessica Walter",
            "Donna Mills",
            "John Larch",
            "Jack Ging",
            "Irene Hervey",
            "James McEachin",
            "Clarice Taylor",
            "Don Siegel"
        ],
        "year": 1971,
        "duration": 102,
        "country": "Estados Unidos",
        "genres": [
            "Intriga",
            "Drama",
            "Crimen",
            "Radio",
            "Home Invasion"
        ],
        "synopsis": "Dave es un locutor de radio especializado en jazz en Carmel. Como suele atraer la atención de las mujeres, no le sorprende que Evelyn lo acompañe a casa para pasar una noche de pasión. A ella le gusta llamar a su programa para pedir el tema “Misty”. Cuando empieza a comportarse de forma extraña y posesiva, él intenta quitársela de encima, pero ella no capta la indirecta y sus acciones comienzan a adquirir un cariz siniestro.",
        "screenings": [
            {
                "cinema": "Cine Doré",
                "date": "2026-12-19",
                "time": "20:30"
            },
            {
                "cinema": "Cine Doré",
                "date": "2026-12-22",
                "time": "17:30"
            }
        ]
    },
    {
        "id": "bajo-los-techos-de-paris-1930",
        "title": "Bajo los techos de París",
        "originalTitle": "Sous les toits de Paris",
        "poster": "images/bajo-los-techos-de-paris-1930.jpg",
        "director": "René Clair",
        "cast": [
            "Albert Préjean",
            "Pola Illéry",
            "Edmond T. Gréville",
            "Gaston Modot",
            "Bill Bocket",
            "Raymond Aimos",
            "Paul Ollivier",
            "Thomy Bourdelle",
            "Jane Pierson"
        ],
        "year": 1930,
        "duration": 96,
        "country": "Francia",
        "genres": [
            "Comedia",
            "Drama",
            "Musical",
            "Romance",
            "Realismo poético francés"
        ],
        "synopsis": "Albert, cantante callejero que vende partituras en las calles de un barrio popular de París, se enamora de Pola, una joven rumana. Pero su amigo Louis y el matón Fred también la pretenden, y un malentendido lleva a Albert a la cárcel.",
        "screenings": [
            {
                "cinema": "Cine Doré",
                "date": "2026-12-20",
                "time": "17:30",
                "version": "Copia restaurada"
            },
            {
                "cinema": "Cine Doré",
                "date": "2026-12-30",
                "time": "17:30",
                "version": "Copia restaurada"
            }
        ]
    },
    {
        "id": "ejecucion-inminente-1999",
        "title": "Ejecución inminente",
        "originalTitle": "True Crime",
        "poster": "images/ejecucion-inminente-1999.jpg",
        "director": "Clint Eastwood",
        "cast": [
            "Clint Eastwood",
            "Isaiah Washington",
            "Lisa Gay Hamilton",
            "James Woods",
            "Denis Leary",
            "Diane Venora",
            "Bernard Hill",
            "Michael McKean",
            "Michael Jeter",
            "Mary McCormack",
            "Graham Beckel",
            "Lucy Liu"
        ],
        "year": 1999,
        "duration": 127,
        "country": "Estados Unidos",
        "genres": [
            "Intriga",
            "Thriller",
            "Periodismo"
        ],
        "synopsis": "Everett fue un periodista estrella en The New York Times, pero renunció por principios cuando su editor descartó un reportaje que habría perjudicado al alcalde. Tras acabar relegado en The Oakland Tribune, Everett sigue dejándose llevar por su instinto o, como él lo llama, su “olfato”. En un caso criminal anterior, ese “olfato” le jugó una mala pasada, lo que contribuyó a que decidiera dejar el alcohol. Ahora, una sustitución de última hora —que lleva a Everett a entrevistar a un recluso condenado a muerte el mismo día de su ejecución— le brinda al periodista una segunda oportunidad.",
        "screenings": [
            {
                "cinema": "Cine Doré",
                "date": "2026-12-20",
                "time": "20:30"
            },
            {
                "cinema": "Cine Doré",
                "date": "2026-12-29",
                "time": "17:30"
            }
        ]
    },
    {
        "id": "allo-berlin-ici-paris-1932",
        "title": "Allô Berlin? Ici Paris!",
        "originalTitle": "Allo Berlin? Ici Paris!",
        "poster": "images/allo-berlin-ici-paris-1932.jpg",
        "director": "Julien Duvivier",
        "cast": [
            "Josette Day",
            "Germaine Aussey",
            "Wolfgang Klein",
            "Karel Stepanek",
            "Charles Redgie",
            "Hans Henninger",
            "Georges Boulanger",
            "Albert Broquin"
        ],
        "year": 1932,
        "duration": 85,
        "country": "Francia, Alemania",
        "genres": [
            "Comedia",
            "Romance"
        ],
        "synopsis": "Annette, telefonista en París, y Erich, operador en Berlín, se enamoran a través de la línea que conecta ambas capitales sin haberse visto nunca. Cuando por fin se encuentran, las confusiones y la intervención de su amiga Lili complican el romance.",
        "screenings": [
            {
                "cinema": "Cine Doré",
                "date": "2026-12-23",
                "time": "17:30"
            }
        ]
    },
    {
        "id": "rare-exports-un-cuento-gamberro-de-navidad-2010",
        "title": "Rare Exports: Un cuento gamberro de Navidad",
        "originalTitle": "Rare Exports: A Christmas Tale",
        "poster": "images/rare-exports-un-cuento-gamberro-de-navidad-2010.jpg",
        "director": "Jalmari Helander",
        "cast": [
            "Onni Tommila",
            "Jorma Tommila",
            "Per Christian Ellefsen",
            "Tommi Korpela",
            "Rauno Juvonen",
            "Peeter Jakobi",
            "Jonathan Hutchings",
            "Ilmari Järvenpää",
            "Risto Salmi"
        ],
        "year": 2010,
        "duration": 82,
        "country": "Finlandia, Noruega, Suecia, Francia",
        "genres": [
            "Fantástico",
            "Comedia",
            "Navidad",
            "Caza",
            "Zonas frías/polares",
            "Comedia negra"
        ],
        "synopsis": "En la Laponia finlandesa, unas excavaciones en la montaña de Korvatunturi sacan a la luz un secreto ancestral, poco antes de Navidad. Pronto empiezan a desaparecer niños y los renos aparecen masacrados. El pequeño Pietari, que conoce la verdadera y terrible leyenda de Santa Claus, intentará salvar a su padre y a su pueblo.",
        "screenings": [
            {
                "cinema": "Cine Doré",
                "date": "2026-12-26",
                "time": "17:30"
            }
        ]
    },
    {
        "id": "dal-mio-punto-di-vista-2025",
        "title": "Dal mio punto di vista",
        "originalTitle": "Dal mio punto di vista",
        "poster": "images/dal-mio-punto-di-vista-2025.jpg",
        "director": "Roberto Marra",
        "cast": [],
        "year": 2025,
        "duration": 79,
        "country": "Italia",
        "genres": [
            "Documental"
        ],
        "synopsis": "Iván es un músico napolitano ciego de nacimiento que vive en Berlin. Después de años viviendo lejos de casa, vuelve a su ciudad de origen para someterse a una última, decisiva serie de exámenes genéticos: los resultados determinarán si es apto para una intervención experimental que podría devolverle la vista. En espera de la decisión de los médicos, Iván emprende un tránsito íntimo y sensorial entre las callejuelas y las voces de Nápoles. Un recorrido suspendido entre pasado y futuro, en donde la perspectiva de descubrir el mundo de colores se entrelaza con el miedo a perder la identidad construida hasta ese momento a través de sonidos, olores, tacto y sombras. Un retrato delicado y profundo sobre el significado de la mirada y sobre lo que define realmente nuestro modo de habitar la realidad.",
        "screenings": []
    },
    {
        "id": "in-un-battito-2026",
        "title": "In un battito",
        "originalTitle": "In un battito",
        "poster": "images/in-un-battito-2026.jpg",
        "director": "Giovanni Troilo",
        "cast": [],
        "year": 2026,
        "duration": 97,
        "country": "Italia",
        "genres": [
            "Documental"
        ],
        "synopsis": "El documental narra la historia del futbolista Edoardo Bove y los meses dramáticos posteriores al 1 de diciembre de 2004, cuando – durante el partido de Serie A entre la Fiorentina y el Inter – el joven centro campista se desplomó repentinamente en el terreno de juego a causa de un paro cardiaco.La rápida intervención de los servicios de asistencia le salvaron la vida, pero ese episodio suspendió de repente una carrera en ascenso y una vida ya trazada. La implantación de un desfibrilador subcutáneo, aun salvándole la vida, le impide seguir jugando en Italia según la normativa deportiva en vigor.",
        "screenings": []
    },
    {
        "id": "still-game-2026",
        "title": "Still Game",
        "originalTitle": "Still Game",
        "poster": "images/still-game-2026.jpg",
        "director": "Riccardo Denaro",
        "cast": [],
        "year": 2026,
        "duration": 9,
        "country": "Italia",
        "genres": [
            "Documental"
        ],
        "synopsis": "Anna tiene dieciocho años, pasión por la música y un futuro prometedor en voleibol. Cuando una indisposición en el campo la lleva a descubrir que tiene diabetes de tipo 1, su mundo parece detenerse: desbordada por el miedo y por el rechazo a la etiqueta de “enferma”, decide abandonar el deporte y aislarse. Será el encuentro con Samu, un coetáneo que convive con la misma enfermedad, lo que la ayudará a cambiar de perspectiva y a descubrir que un diagnóstico no termina con tus sueños, sino que marca el inicio de un nuevo partido que jugar.",
        "screenings": []
    },
    {
        "id": "aspettando-mr-hyde-2026",
        "title": "Aspettando Mr. Hyde",
        "originalTitle": "Aspettando Mr. Hyde",
        "poster": "images/aspettando-mr-hyde-2026.jpg",
        "director": "Donatella Romani, Roberto Amato",
        "cast": [
            "Gianmarco Tognazzi"
        ],
        "year": 2026,
        "duration": 57,
        "country": "Italia",
        "genres": [
            "Documental"
        ],
        "synopsis": "Para quien convive con un angioedema hereditario, una rara enfermedad genética, la cotidianidad está marcada por la espera de un enemigo invisible: de repente, el cuerpo se inflama y se deforma sin previo aviso, justo como la metamorfosis de Mr. Hyde. Acompañado por la voz en off de Gianmarco Tognazzi, el documental entrelaza los testimonios íntimos de pacientes, familiares y médicos en cinco capítulos emotivos. Una narración intensa y necesaria que transforma la fragilidad en conciencia, celebrando el valor de reliliciencia y las nuevas esperanzas ofrecidas por la investigación científica.",
        "screenings": [
            {
                "cinema": "Cine Estudio (Círculo de Bellas Artes)",
                "date": "2026-12-11",
                "time": "19:00",
                "version": "Entrada libre hasta completar aforo"
            }
        ]
    },
    {
        "id": "il-mut-il-cuet-e-il-vuarp-2025",
        "title": "Il mut, il çuet e il vuarp",
        "originalTitle": "Il mut, il çuet e il vuarp",
        "poster": "images/il-mut-il-cuet-e-il-vuarp-2025.jpg",
        "director": "Christian Canderan",
        "cast": [],
        "year": 2025,
        "duration": 60,
        "country": "Italia",
        "genres": [
            "Documental"
        ],
        "synopsis": "Tres amigos con discapacidad – Narciso, comerciante de arte mudo, Paolo, ex atleta paralímpico cojo, y Marco, cantautor ciego – implican al director Stefano en un desafío fuera de lo común: grabar juntos una película western real entre las montañas de Friuli. Una película documental abrumadora y auto irónica que juega con los lugares comunes y transforma la cámara en un extraordinario instrumento de libertad, amistad y rescate.",
        "screenings": [
            {
                "cinema": "Cine Estudio (Círculo de Bellas Artes)",
                "date": "2026-12-11",
                "time": "20:30",
                "version": "Entrada libre hasta completar el aforo"
            }
        ]
    },
    {
        "id": "la-herencia-de-flora-2024",
        "title": "La herencia de Flora",
        "originalTitle": "La herencia de Flora",
        "poster": "images/la-herencia-de-flora-2024.jpg",
        "director": "Augusto Tamayo San Román",
        "cast": [
            "Paloma Yerovi",
            "Diego Bertie",
            "Gonzalo Revoredo",
            "Alberto Isola",
            "Joaquín de Orbegoso",
            "Jimena Lindo",
            "Silvana Cañote",
            "Mónica Sánchez",
            "Augusto Tamayo San Román",
            "Milena Alva",
            "Ana Cecilia Natteri",
            "Bruno Odar",
            "Marcello Rivera",
            "Ramón García",
            "Carolina Cano"
        ],
        "year": 2024,
        "duration": 133,
        "country": "Perú",
        "genres": [
            "Drama",
            "Biográfico",
            "Histórico"
        ],
        "synopsis": "Basada en hechos reales, retrata la vida de Flora Tristán, precursora del feminismo y de la defensa de los derechos sociales en el siglo XIX.",
        "screenings": [
            {
                "cinema": "Cine Estudio (Círculo de Bellas Artes)",
                "date": "2026-12-12",
                "time": "17:00",
                "version": "Presentación. Entrada libre hasta completar aforo"
            }
        ]
    },
    {
        "id": "raiz-2024",
        "title": "Raíz",
        "originalTitle": "Raíz",
        "poster": "images/raiz-2024.jpg",
        "director": "Franco García Becerra",
        "cast": [
            "Alberth Merma",
            "Nely Huayta Cutipa",
            "Richard Taipe",
            "José Merma",
            "Deyvis Mayo",
            "Rubén Huillca",
            "Ruperta Condori"
        ],
        "year": 2024,
        "duration": 83,
        "country": "Perú, Chile",
        "genres": [
            "Drama"
        ],
        "synopsis": "Esta película propone un acercamiento a la cotidianidad del mundo andino desde la mirada de un niño quechua. Por ello, el universo que se construye tiene la marca de la ingenuidad y de la transparencia propias de la edad, desde una narración simple que permite atrapar la sensibilidad de las infancias.",
        "screenings": [
            {
                "cinema": "Cine Estudio (Círculo de Bellas Artes)",
                "date": "2026-12-12",
                "time": "21:30",
                "version": "Entrada libre hasta completar aforo"
            }
        ]
    },
    {
        "id": "islandia-2023",
        "title": "Islandia",
        "originalTitle": "Islandia",
        "poster": "images/islandia-2023.jpg",
        "director": "Ina Mayushin",
        "cast": [
            "Claudia Solís",
            "Mariafe Vargas Inca",
            "Liliana Alegría",
            "Alberick Garcia Cerna",
            "Dante Del Águila",
            "Francois Macedo",
            "Mateo Ramírez Nunta",
            "Fernando Añaños"
        ],
        "year": 2023,
        "duration": 77,
        "country": "Perú",
        "genres": [
            "Drama"
        ],
        "synopsis": "Emilia es una joven viuda, que junto a su pequeña hija Irina, viaja por el río rumbo a Islandia en los años 50. Debido al bajo caudal, se quedan varadas en Santos, un pequeño poblado de la Amazonía peruana. El tiempo que permanecen allí es suficiente para que cambie el rumbo de sus vidas. Emilia se convierte en la primera maestra del pueblo. 50 años después, su legado permanece.",
        "screenings": [
            {
                "cinema": "Cine Estudio (Círculo de Bellas Artes)",
                "date": "2026-12-13",
                "time": "21:00",
                "version": "Entrada libre hasta completar aforo"
            }
        ]
    },
    {
        "id": "fuga-2024",
        "title": "Fuga",
        "originalTitle": "Fuga",
        "poster": "images/fuga-2024.jpg",
        "director": "Mary Jiménez, Bénédicte Liénard",
        "cast": [
            "Saor Sax",
            "Valentina Linares Gonzalez",
            "Miguel Gomez Grandes",
            "Dimas García Torres",
            "Willy Pinchi Ibuiza"
        ],
        "year": 2024,
        "duration": 89,
        "country": "Bélgica, Francia, Países Bajos, Perú",
        "genres": [
            "Drama",
            "Romance"
        ],
        "synopsis": "En el corazón de la Amazonia peruana, Saor, un joven indio andrógino, lleva un ataúd. Lleva a Valentina, su amante, de vuelta a su pueblo natal para enterrarla. Cuando Valentina dejó este pueblo hace años, antes de convertirse en cantante transexual en una ciudad lejana, la gente de aquí la conocía como Pol. El pasado y la muerte de Valentina siguen siendo un enigma.",
        "screenings": [
            {
                "cinema": "Cine Estudio (Círculo de Bellas Artes)",
                "date": "2026-12-13",
                "time": "17:00",
                "version": "Entrada libre hasta completar aforo"
            }
        ]
    },
    {
        "id": "el-corazon-del-lobo-2025",
        "title": "El corazón del lobo",
        "originalTitle": "El corazón del lobo",
        "poster": "images/el-corazon-del-lobo-2025.jpg",
        "director": "Francisco J. Lombardi",
        "cast": [
            "Jared Vicente Sánchez",
            "Víctor Acurio",
            "Silvana Díaz Goicochea",
            "Paul Ramírez",
            "Martín Martínez",
            "Jose Fernandez",
            "Alberick García",
            "Martín Velasquez",
            "Alberick Garcia Cerna"
        ],
        "year": 2025,
        "duration": 99,
        "country": "Perú",
        "genres": [
            "Drama",
            "Thriller"
        ],
        "synopsis": "Aquiles, un niño amazónico, es secuestrado por el grupo terrorista Sendero Luminoso. A través de su testimonio, asistimos a su tránsito forzado de víctima a combatiente y a su desesperado intento por escapar.",
        "screenings": [
            {
                "cinema": "Cine Estudio (Círculo de Bellas Artes)",
                "date": "2026-12-13",
                "time": "19:00",
                "version": "Entrada libre hasta completar aforo"
            }
        ]
    },
    {
        "id": "un-mundo-para-julius-2021",
        "title": "Un mundo para Julius",
        "originalTitle": "Un mundo para Julius",
        "poster": "images/un-mundo-para-julius-2021.jpg",
        "director": "Rossana Díaz Costa",
        "cast": [
            "Augusto Linares",
            "Rodrigo Barba",
            "Mayella Lloclla",
            "Nacho Fresneda",
            "Camila Mac Lennan",
            "Liliana Alegría",
            "Fiorella De Ferrari",
            "Fernando Bacilio",
            "Hermelinda Luján",
            "Américo Zúñiga",
            "Antonieta Pari",
            "Matías Raygada",
            "Javier Sardá",
            "Gonzalo Torres"
        ],
        "year": 2021,
        "duration": 104,
        "country": "Perú",
        "genres": [
            "Drama"
        ],
        "synopsis": "Julius es un niño de clase alta en la Lima de los años 50. Vive en un palacio con su aristocrática familia y una extensa servidumbre. Conforme pasan los años, Julius poco a poco irá perdiendo la inocencia, al descubrir -y nunca comprender- un mundo adulto lleno de desigualdades e injusticias.",
        "screenings": [
            {
                "cinema": "Cine Estudio (Círculo de Bellas Artes)",
                "date": "2026-12-14",
                "time": "20:00",
                "version": "Entrada libre hasta completar aforo"
            }
        ]
    },
    {
        "id": "cuentos-inmorales-1978",
        "title": "Cuentos inmorales",
        "originalTitle": "Cuentos inmorales",
        "poster": "images/cuentos-inmorales-1978.jpg",
        "director": "José Carlos Huayhuaca, Augusto Tamayo San Román, Pili Flores-Guerra, Francisco J. Lombardi",
        "cast": [
            "Carmen Rosa Díez Canseco",
            "Yvonne Frayssinet",
            "Clorinda Baca",
            "Mary Ann Sarmiento",
            "Gianfranco Annichini",
            "Alejandro Guimoye",
            "Julio Moreno",
            "Jorge García Bustamante",
            "Alberto Arrese",
            "Jorge Rodríguez Paz",
            "Hugo Soriano",
            "Francisco León",
            "Augusto Salazar",
            "Rosa María Lombardi",
            "Pili Flores Guerra",
            "Augusto Tamayo San Román"
        ],
        "year": 1978,
        "duration": 115,
        "country": "Perú",
        "genres": [
            "Drama"
        ],
        "synopsis": "Película que narra cuatro historias de intriga familiar.",
        "screenings": [
            {
                "cinema": "Cine Estudio (Círculo de Bellas Artes)",
                "date": "2026-12-14",
                "time": "22:00",
                "version": "Entrada libre hasta completar aforo"
            }
        ]
    },
    {
        "id": "kinra-2023",
        "title": "Kinra",
        "originalTitle": "Kinra",
        "poster": "images/kinra-2023.jpg",
        "director": "Marco Panatonic",
        "cast": [
            "Raúl Challa",
            "Tomasa Sivincha",
            "Yuri Choa",
            "Marcosa Huamani",
            "Lizbeth Cabrera"
        ],
        "year": 2023,
        "duration": 157,
        "country": "Perú",
        "genres": [
            "Drama"
        ],
        "synopsis": "Película dramática peruana que cuenta la historia de un joven andino, Atoqcha, que trata de ganarse la vida en Cusco, donde en su búsqueda de un hogar y empleo para seguir sus estudios de ingeniería civil, forma una estrecha conexión con un amigo que lo acoge como familia. Sin embargo, su regreso a su lugar de nacimiento, Kinra, donde su madre y hermana también buscan su propio destino, es inevitable.",
        "screenings": [
            {
                "cinema": "Cine Estudio (Círculo de Bellas Artes)",
                "date": "2026-12-14",
                "time": "17:00",
                "version": "Entrada libre hasta completar aforo"
            }
        ]
    },
    {
        "id": "ashima-1964",
        "title": "Ashima",
        "originalTitle": "阿诗玛 (Āshīmǎ)",
        "poster": "images/ashima-1964.jpg",
        "director": "Liu Qiong",
        "cast": [
            "Yang Likun",
            "Baosier",
            "Cui Chaoming",
            "Han Fei",
            "Huang Qiongying",
            "Liu Jie"
        ],
        "year": 1964,
        "duration": 88,
        "country": "China",
        "genres": [
            "Musical",
            "Romance"
        ],
        "synopsis": "Primera película musical en color. Narra una célebre leyenda de amor de una minoría étnica de Yunnan, envuelta en cantos, danzas y trajes tradicionales.",
        "screenings": [
            {
                "cinema": "Cine Estudio (Círculo de Bellas Artes)",
                "date": "2026-12-16",
                "time": "17:00"
            }
        ]
    },
    {
        "id": "chinatown-cha-cha-2024",
        "title": "Chinatown Cha-Cha",
        "originalTitle": "女人世界 (Nǚrén Shìjiè)",
        "poster": "images/chinatown-cha-cha-2024.jpg",
        "director": "Luka Yuanyuan Yang",
        "cast": [],
        "year": 2024,
        "duration": 85,
        "country": "China",
        "genres": [
            "Documental"
        ],
        "synopsis": "Un aclamado tributo a las bailarinas de la diáspora en Estados Unidos. Entre números musicales y vitalidad, retrata a unas mujeres pioneras que jamás dejaron de bailar.",
        "screenings": [
            {
                "cinema": "Cine Estudio (Círculo de Bellas Artes)",
                "date": "2026-12-16",
                "time": "19:30"
            }
        ]
    },
    {
        "id": "a-long-shot-2023",
        "title": "A Long Shot",
        "originalTitle": "老枪 (Lǎo Qiāng)",
        "poster": "images/a-long-shot-2023.jpg",
        "director": "Gao Peng",
        "cast": [
            "Lei Feng",
            "Amanda Qin",
            "Shao Bing",
            "Zhengjie Zhou",
            "Zu Feng"
        ],
        "year": 2023,
        "duration": 117,
        "country": "China",
        "genres": [
            "Thriller",
            "Drama"
        ],
        "synopsis": "Encuadrada en el Dongbei Renaissance, es un vibrante thriller ambientado en los años 90 que explora la tensión y la desesperación en una fábrica en declive.",
        "screenings": [
            {
                "cinema": "Cine Estudio (Círculo de Bellas Artes)",
                "date": "2026-12-17",
                "time": "17:00"
            }
        ]
    },
    {
        "id": "carefree-days-2023",
        "title": "Carefree Days",
        "originalTitle": "逍遥游 (Xiāoyáo Yóu)",
        "poster": "images/carefree-days-2023.jpg",
        "director": "Liang Ming",
        "cast": [
            "Ai Liya",
            "Xueqin Li",
            "Long Liang",
            "Xingchen Lü",
            "Zi Xi",
            "Zhao Bingrui",
            "Li Congxi"
        ],
        "year": 2023,
        "duration": 122,
        "country": "China",
        "genres": [
            "Drama"
        ],
        "synopsis": "Inauguró la sección Nuevos Directores de San Sebastián 2023. Perteneciente a la corriente Dongbei Renaissance, ofrece un emotivo retrato sobre la juventud, la enfermedad y la búsqueda de sentido en el noreste.",
        "screenings": [
            {
                "cinema": "Cine Estudio (Círculo de Bellas Artes)",
                "date": "2026-12-17",
                "time": "19:30"
            }
        ]
    },
    {
        "id": "pegasus-2019",
        "title": "Pegasus",
        "originalTitle": "飞驰人生 (Fēichí Rénshēng)",
        "poster": "images/pegasus-2019.jpg",
        "director": "Han Han",
        "cast": [
            "Shen Teng",
            "Winston Chao",
            "He Sui",
            "Tian Yuan",
            "Johnny Huang",
            "Pan Xiaoting",
            "Yin Zheng",
            "Yin Fang",
            "Tian Yu",
            "Yi Xiaoxing",
            "Pierre Bourdaud"
        ],
        "year": 2019,
        "duration": 98,
        "country": "China",
        "genres": [
            "Comedia"
        ],
        "synopsis": "La comedia de rallyes que arrasó en la taquilla. Protagonizada por Shen Teng, narra con ritmo vertiginoso y humor la historia de un expiloto decidido a regresar a las pistas a toda costa.",
        "screenings": [
            {
                "cinema": "Cine Estudio (Círculo de Bellas Artes)",
                "date": "2026-12-18",
                "time": "17:00"
            }
        ]
    },
    {
        "id": "a-story-about-fire-2025",
        "title": "A Story About Fire",
        "originalTitle": "燃比娃 (Rán Bǐ Wá)",
        "poster": "images/a-story-about-fire-2025.jpg",
        "director": "Li Wenyu",
        "cast": [
            "Zhou Xun"
        ],
        "year": 2025,
        "duration": 85,
        "country": "China",
        "genres": [
            "Animación"
        ],
        "synopsis": "Una joya de animación artesanal pintada a mano sobre papel de arroz. Con la voz de Zhou Xun, esta película estrenada en la Berlinale 2025 explora las tradiciones y la fantasía a través de una deslumbrante riqueza plástica.",
        "screenings": [
            {
                "cinema": "Cine Estudio (Círculo de Bellas Artes)",
                "date": "2026-12-19",
                "time": "17:00"
            }
        ]
    },
    {
        "id": "primavera-en-un-pueblo-pequeno-1948",
        "title": "Primavera en un pueblo pequeño",
        "originalTitle": "小城之春 (Xiǎochéng zhī Chūn)",
        "poster": "images/primavera-en-un-pueblo-pequeno-1948.jpg",
        "director": "Fei Mu",
        "cast": [
            "Wei Wei",
            "Shi Yu",
            "Li Wei",
            "Zhang Hongmei",
            "Cui Chaoming"
        ],
        "year": 1948,
        "duration": 94,
        "country": "China",
        "genres": [
            "Romance",
            "Drama"
        ],
        "synopsis": "Una joya del cine. Poética y con una delicada narrativa visual, explora el deseo, la contención moral y la melancolía del alma humana.",
        "screenings": [
            {
                "cinema": "Cine Estudio (Círculo de Bellas Artes)",
                "date": "2026-12-20",
                "time": "17:00"
            }
        ]
    },
    {
        "id": "we-are-aliens-2026",
        "title": "We Are Aliens",
        "originalTitle": "We Are Aliens",
        "poster": "images/we-are-aliens-2026.jpg",
        "director": "Kohei Kadowaki",
        "cast": [
            "Ryôta Bandô",
            "Harumi Edo",
            "Yûto Maki",
            "Kemuri Matsui",
            "Tasuku Nakagome",
            "Amane Okayama",
            "Reika Ohzeki",
            "Gaku Sano",
            "Arisa Sasaki",
            "Ten Yamasaki"
        ],
        "year": 2026,
        "duration": 116,
        "country": "Japón",
        "genres": [
            "Animación",
            "Drama"
        ],
        "synopsis": "Un verano, mientras cursa tercero de primaria, un chico callado llamado Tsubasa conoce a Kyotaro, el centro de admiración de la clase, y ambos se hacen íntimos amigos. Dentro de su pequeño mundo, comparten momentos irremplazables, hasta que un pequeño incidente rompe repentinamente su relación.",
        "screenings": [
            {
                "cinema": "Cines Embajadores",
                "date": "2026-12-11",
                "time": "22:30"
            },
            {
                "cinema": "Cines Embajadores",
                "date": "2026-12-12",
                "time": "22:35"
            },
            {
                "cinema": "Cines Embajadores",
                "date": "2026-12-14",
                "time": "22:20",
                "version": "Embajadores Río"
            }
        ]
    },
    {
        "id": "todos-somos-gaza-2025",
        "title": "Todos somos Gaza",
        "originalTitle": "Todos somos Gaza (Nacido en Gaza 2)",
        "poster": "images/todos-somos-gaza-2025.jpg",
        "director": "Hernán Zin",
        "cast": [],
        "year": 2025,
        "duration": 106,
        "country": "España",
        "genres": [
            "Documental"
        ],
        "synopsis": "Desde noviembre de 2023, Hernán Zin está documentando, junto a un gran equipo de periodistas palestinos, cada masacre, cada violación de los derechos humanos, perpetrados en Gaza. Un documento histórico único. Además de buscar a los protagonistas del primer documental surgieron las preguntas, ¿qué ha sido de ellos? ¿dónde están? Algo que cientos de miles de personas, que ya vieron Nacido en Gaza, comenzaron a cuestionar en las redes sociales. Pero no solo eso, el director intenta que su película vaya más allá y de ahí el lema: \"Todos somos Gaza\".",
        "screenings": [
            {
                "cinema": "Cines Embajadores",
                "date": "2026-12-14",
                "time": "19:45",
                "version": "Coloquio con Amnistía Internacional"
            }
        ]
    },
    {
        "id": "flow-2024",
        "title": "Flow",
        "originalTitle": "Flow",
        "poster": "images/flow-2024.jpg",
        "director": "Gints Zilbalodis",
        "cast": [],
        "year": 2024,
        "duration": 83,
        "country": "Letonia, Bélgica, Francia",
        "genres": [
            "Animación",
            "Aventuras"
        ],
        "synopsis": "Un gato se despierta en un mundo cubierto de agua, donde la raza humana parece haber desaparecido. Busca refugio en un barco con un grupo de otros animales. Pero llevarse bien con ellos resulta ser un reto aún mayor que superar su miedo al agua. Todos tendrán que aprender a superar sus diferencias y adaptarse a este nuevo mundo en el que se encuentran.",
        "screenings": [
            {
                "cinema": "Cines Embajadores",
                "date": "2026-12-19",
                "time": "12:00"
            }
        ]
    },
    {
        "id": "la-historia-interminable-1984",
        "title": "La historia interminable",
        "originalTitle": "Die unendliche Geschichte",
        "poster": "images/la-historia-interminable-1984.jpg",
        "director": "Wolfgang Petersen",
        "cast": [
            "Barret Oliver",
            "Noah Hathaway",
            "Moses Gunn",
            "Tami Stronach",
            "Patricia Hayes",
            "Sydney Bromley",
            "Thomas Hill",
            "Deep Roy"
        ],
        "year": 1984,
        "duration": 94,
        "country": "Alemania, Estados Unidos",
        "genres": [
            "Fantástico",
            "Infantil",
            "Aventuras"
        ],
        "synopsis": "Escondido en el desván de su colegio, Bastian devora durante las horas de clase un libro enigmático, \"La historia interminable\", que relata la paulatina destrucción del Reino de Fantasía. Una especie de \"Nada\" misteriosa destruye el país y a las criaturas que lo habitan. A medida que avanza en la lectura, Bastian se da cuenta de que la salvación de Fantasía depende de él; de que consiga entrar dentro del libro…",
        "screenings": [
            {
                "cinema": "Cines Embajadores",
                "date": "2026-12-26",
                "time": "12:00",
                "version": "Doblada al español"
            }
        ]
    },
    {
        "id": "regreso-al-futuro-1985",
        "title": "Regreso al futuro",
        "originalTitle": "Back to the Future",
        "poster": "images/regreso-al-futuro-1985.jpg",
        "director": "Robert Zemeckis",
        "cast": [
            "Michael J. Fox",
            "Christopher Lloyd",
            "Lea Thompson",
            "Crispin Glover",
            "Claudia Wells",
            "Thomas F. Wilson",
            "James Tolkan",
            "Billy Zane",
            "Sachi Parker",
            "Marc McClure"
        ],
        "year": 1985,
        "duration": 116,
        "country": "Estados Unidos",
        "genres": [
            "Ciencia ficción",
            "Comedia",
            "Fantástico",
            "Aventuras"
        ],
        "synopsis": "El adolescente Marty McFly es amigo de Doc, un científico al que todos toman por loco. Cuando Doc crea una máquina para viajar en el tiempo, un error fortuito hace que Marty llegue a 1955, año en el que sus futuros padres aún no se habían conocido. Después de impedir su primer encuentro, deberá conseguir que se conozcan y se casen; de lo contrario, su existencia no sería posible.",
        "screenings": [
            {
                "cinema": "Cines Embajadores",
                "date": "2027-01-09",
                "time": "12:00",
                "version": "Doblada al español"
            }
        ]
    },
    {
        "id": "sin-perdon-1992",
        "title": "Sin perdón",
        "originalTitle": "Unforgiven",
        "poster": "images/sin-perdon-1992.jpg",
        "director": "Clint Eastwood",
        "cast": [
            "Clint Eastwood",
            "Gene Hackman",
            "Morgan Freeman",
            "Richard Harris",
            "Jaimz Woolvett",
            "Saul Rubinek",
            "Frances Fisher",
            "Anna Thomson"
        ],
        "year": 1992,
        "duration": 130,
        "country": "Estados Unidos",
        "genres": [
            "Drama",
            "Western"
        ],
        "synopsis": "Tras escapar de la muerte por los pelos, la horriblemente desfigurada prostituta Delilah Fitzgerald y sus horrorizados e igualmente furiosos compañeros de trabajo se arman de valor para buscar venganza en el peligroso pueblo de Big Whiskey, en Wyoming, en la década de 1880. Con una cuantiosa recompensa por la cabeza de los perpetradores, impulsada por la falta de justicia del duro sheriff \"Little Bill\" Daggett, el infame ex forajido y ahora desamparado criador de cerdos de Kansas, William Munny, se embarca en una última y letal misión para encontrar a los responsables del atroz crimen.",
        "screenings": [
            {
                "cinema": "Cines Verdi",
                "date": "2027-01-14",
                "time": "20:30"
            }
        ]
    },
    {
        "id": "orlando-1992",
        "title": "Orlando",
        "originalTitle": "Orlando",
        "poster": "images/orlando-1992.jpg",
        "director": "Sally Potter",
        "cast": [
            "Tilda Swinton",
            "Billy Zane",
            "Lothaire Bluteau",
            "Quentin Crisp",
            "John Wood",
            "Charlotte Valandrey",
            "Heathcote Williams",
            "Toby Jones"
        ],
        "year": 1992,
        "duration": 94,
        "country": "Reino Unido, Rusia, Italia, Francia, Países Bajos",
        "genres": [
            "Fantástico",
            "Drama"
        ],
        "synopsis": "Después de que la reina Isabel I le ordena no envejecer, un joven noble lucha con el amor y su lugar en el mundo. Orlando es una criatura melancólica e independiente, un ser ambiguo e inmortal que con el paso de los siglos pasa de hombre a mujer, mientras bucea en los misterios de la vida, el arte y la pasión.",
        "screenings": [
            {
                "cinema": "Cineteca Madrid",
                "date": "2026-12-22",
                "time": "20:00"
            }
        ]
    },
    {
        "id": "el-amor-de-swann-1984",
        "title": "El amor de Swann",
        "originalTitle": "Un amour de Swann",
        "poster": "images/el-amor-de-swann-1984.jpg",
        "director": "Volker Schlöndorff",
        "cast": [
            "Jeremy Irons",
            "Ornella Muti",
            "Fanny Ardant",
            "Alain Delon",
            "Marie-Christine Barrault",
            "Nathalie Juvet",
            "Anne Bennent"
        ],
        "year": 1984,
        "duration": 106,
        "country": "Francia, Alemania",
        "genres": [
            "Drama",
            "Romance"
        ],
        "synopsis": "El elegante y cultivado soltero Charles Swann se mueve entre los poderosos círculos de la alta burguesía del París de la Belle Époque. Cuando se encapricha de Odette de Crécy, una bellísima prostituta, sus amigos le advierten en contra de todo compromiso serio. Pero Swann se enamora, ignora las advertencias y se casa.",
        "screenings": [
            {
                "cinema": "Cineteca Madrid",
                "date": "2026-12-26",
                "time": "20:00"
            }
        ]
    },
    {
        "id": "la-lectora-1988",
        "title": "La lectora",
        "originalTitle": "La lectrice",
        "poster": "images/la-lectora-1988.jpg",
        "director": "Michel Deville",
        "cast": [
            "Miou-Miou",
            "Christian Ruché",
            "Sylvie Laporte",
            "Michel Raskine",
            "Brigitte Catillon",
            "Régis Royer",
            "Simon Eine",
            "André Wilms",
            "Christian Blanc"
        ],
        "year": 1988,
        "duration": 99,
        "country": "Francia",
        "genres": [
            "Drama",
            "Comedia"
        ],
        "synopsis": "Constance es una chica a la que le gusta leer. La lectura es para ella fantasía, sueño, imagen de un mundo irrealizable pero bello. Leyendo la novela La lectora se identifica con María, su protagonista. Una y otra, en la realidad y en la ficción, irán descubriendo los sabores de la vida. Cada palabra es un goce, un paso profundo en el conocimiento, en los placeres de la libertad y la belleza. Provocación, encanto, placer, deseo, perversidad e inocencia... mucho más que simple erotismo.",
        "screenings": [
            {
                "cinema": "Cineteca Madrid",
                "date": "2026-12-27",
                "time": "20:00"
            }
        ]
    },
    {
        "id": "cuento-de-invierno-1992",
        "title": "Cuento de invierno",
        "originalTitle": "Conte d'hiver",
        "poster": "images/cuento-de-invierno-1992.jpg",
        "director": "Éric Rohmer",
        "cast": [
            "Charlotte Vêry",
            "Frédéric van den Driessche",
            "Michel Voletti",
            "Ava Loraschi",
            "Rosette",
            "Haydée Caillot",
            "Christiane Desbois",
            "Danièle Lebrun",
            "Hervé Furic",
            "Roger Dumas",
            "Marie Rivière"
        ],
        "year": 1992,
        "duration": 114,
        "country": "Francia",
        "genres": [
            "Romance",
            "Drama"
        ],
        "synopsis": "Durante unas vacaciones estivales, Felicia y Charles tienen un apasionado romance, pero debido a una confusión de direcciones pierden el contacto. Cinco años después, en Navidad, Felicia vive en París con su madre y con su hija nacida nueve meses después de aquel verano. En su vida sentimental, Felicia duda entre Maxence, un peluquero, y Loïc, un joven librero intelectual, pero es incapaz de comprometerse con ninguno de ellos porque no puede olvidar a su antiguo amor.",
        "screenings": [
            {
                "cinema": "Cineteca Madrid",
                "date": "2026-12-29",
                "time": "20:00"
            }
        ]
    },
    {
        "id": "principiantes-1986",
        "title": "Principiantes",
        "originalTitle": "Absolute Beginners",
        "poster": "images/principiantes-1986.jpg",
        "director": "Julien Temple",
        "cast": [
            "Eddie O'Connell",
            "Patsy Kensit",
            "David Bowie",
            "James Fox",
            "Ray Davies",
            "Eric Sykes",
            "Mandy Rice-Davies",
            "Steven Berkoff",
            "Lionel Blair"
        ],
        "year": 1986,
        "duration": 108,
        "country": "Reino Unido",
        "genres": [
            "Musical",
            "Drama",
            "Romance"
        ],
        "synopsis": "Londres, 1958. Colin es un fotógrafo joven que está perdidamente enamorado de la modelo Crepe Suzette, pero sus relaciones están estrictamente relacionadas con el mundo de la moda. Así que Colin se involucra con un promotor pop y trata de triunfar en la música. Mientras tanto, la tensión racial aumenta en Notting Hill.",
        "screenings": [
            {
                "cinema": "Cineteca Madrid",
                "date": "2026-12-30",
                "time": "20:00"
            }
        ]
    },
    {
        "id": "la-voz-de-la-luna-1990",
        "title": "La voz de la luna",
        "originalTitle": "La voce della luna",
        "poster": "images/la-voz-de-la-luna-1990.jpg",
        "director": "Federico Fellini",
        "cast": [
            "Roberto Benigni",
            "Paolo Villaggio",
            "Nadia Ottaviani",
            "Marisa Tomasi",
            "Angelo Orlando",
            "Syusy Blady",
            "Sim",
            "Dominique Chevalier"
        ],
        "year": 1990,
        "duration": 126,
        "country": "Italia",
        "genres": [
            "Aventuras",
            "Comedia",
            "Drama"
        ],
        "synopsis": "Las divertidas y entretenidas aventuras de un hombre recientemente dado de alta de un centro de salud mental y su grupo de amigos inadaptados en busca del amor. Última película dirigida por el genio del cine italiano Federico Fellini.",
        "screenings": [
            {
                "cinema": "Cineteca Madrid",
                "date": "2027-01-03",
                "time": "20:00"
            }
        ]
    },
    {
        "id": "i-am-not-a-witch-2017",
        "title": "I Am Not a Witch",
        "originalTitle": "I Am Not a Witch",
        "poster": "images/i-am-not-a-witch-2017.jpg",
        "director": "Rungano Nyoni",
        "cast": [
            "Maggie Mulubwa",
            "Gloria Huwiler",
            "Travers Merrill",
            "Chileshe Kalimamukwento",
            "Henry B.J. Phiri",
            "Dyna Mufuni",
            "Nancy Murilo",
            "Ritah Mubanga",
            "Nellie Munamonga"
        ],
        "year": 2017,
        "duration": 90,
        "country": "Reino Unido",
        "genres": [
            "Drama"
        ],
        "synopsis": "Después de un incidente banal en su pueblo, una niña de ocho años llamada Shula es acusada de brujería. Tiene lugar un juicio rápido, y el Estado se hace cargo de ella encerrándola en un campamento de brujas en medio del desierto. Allí pasa por una ceremonia de iniciación y le enseñan las reglas que deberá seguir en su nueva vida de bruja. Al igual que sus compañeras, Shula está atada a una cinta blanca conectada a una bobina colocada en la rama de un gran árbol. Le dicen que si se le ocurre cortar la cinta, la maldición surtirá efecto y se transformará en cabra.",
        "screenings": [
            {
                "cinema": "Cineteca Madrid",
                "date": "2027-01-07",
                "time": "20:00"
            }
        ]
    },
    {
        "id": "la-cosa-1982",
        "title": "La cosa",
        "originalTitle": "The Thing",
        "poster": "images/la-cosa-1982.jpg",
        "director": "John Carpenter",
        "cast": [
            "Kurt Russell",
            "Wilford Brimley",
            "Keith David",
            "David Clennon",
            "Richard Dysart",
            "Donald Moffat",
            "Richard Masur",
            "T.K. Carter",
            "Charles Hallahan",
            "Peter Maloney",
            "Joel Polis",
            "Thomas G. Waites"
        ],
        "year": 1982,
        "duration": 105,
        "country": "Estados Unidos",
        "genres": [
            "Ciencia ficción",
            "Terror",
            "Fantástico"
        ],
        "synopsis": "Una base aislada en mitad de la Antártida, un perro que llega corriendo entre la nieve, doce hombres atrapados bajo cero y una forma de vida capaz de imitar cualquier organismo a la perfección.",
        "screenings": [
            {
                "cinema": "Palacio de la prensa",
                "date": "2027-01-15",
                "time": "20:00",
                "version": "Coloquio en directo con La Cueva Show"
            }
        ]
    },
    {
        "id": "noche-de-paz-noche-de-muerte-1984",
        "title": "Noche de paz, noche de muerte",
        "originalTitle": "Silent Night, Deadly Night",
        "poster": "images/noche-de-paz-noche-de-muerte-1984.jpg",
        "director": "Charles E. Sellier Jr.",
        "cast": [
            "Lilyan Chauvin",
            "Gilmer McCormick",
            "Toni Nero",
            "Robert Brian Wilson",
            "Britt Leach",
            "Nancy Borgenicht",
            "H.E.D. Redford"
        ],
        "year": 1984,
        "duration": 80,
        "country": "Estados Unidos",
        "genres": [
            "Terror"
        ],
        "synopsis": "A los cinco años, Billy presencia cómo un hombre disfrazado de \"Santa Claus\" asesina brutalmente a sus padres. Años después, el joven, trastornado por su pasado, inicia una serie de macabros crímenes disfrazado como el asesino de sus progenitores.",
        "screenings": [
            {
                "cinema": "Artistic Metropol",
                "date": "2026-12-17",
                "time": "22:20"
            }
        ]
    },
    {
        "id": "el-dia-que-ella-volvio-2026",
        "title": "El día que ella volvió",
        "originalTitle": "The Day She Returns",
        "poster": "images/el-dia-que-ella-volvio-2026.jpg",
        "director": "Hong Sangsoo",
        "cast": [
            "Song Seon-mi",
            "Cho Yun-hee",
            "Park Mi-so",
            "Kim Sun-jin",
            "Oh Yun-su",
            "Kang So-yi",
            "Ha Seong-guk",
            "Shin Seok-ho"
        ],
        "year": 2026,
        "duration": 84,
        "country": "Corea del Sur",
        "genres": [
            "Drama"
        ],
        "synopsis": "Tras doce años alejada de las pantallas, una célebre actriz coreana regresa al cine animada por su hija. Con motivo del estreno de su próxima película, dirigida por un cineasta independiente, tres periodistas se reúnen con ella para hablar de su carrera y de su vida personal. Por la tarde, en su clase de interpretación, su profesora le pide que recree aquellas entrevistas. Sin embargo, es incapaz de recordarlas.",
        "screenings": [
            {
                "cinema": "Cine Estudio (Círculo de Bellas Artes)",
                "date": "2026-12-16",
                "time": "22:00",
                "version": "Precio Reducido"
            },
            {
                "cinema": "Cine Estudio (Círculo de Bellas Artes)",
                "date": "2026-12-20",
                "time": "21:00",
                "version": "Precio reducido"
            }
        ]
    },
    {
        "id": "presentacion-de-from-where-do-you-start-when-drawing-a-flower-2026",
        "title": "From Where Do You Start When Drawing a Flower?",
        "originalTitle": "From Where Do You Start When Drawing a Flower?",
        "poster": "images/presentacion-de-from-where-do-you-start-when-drawing-a-flower-2026.jpg",
        "director": "Matías Piñeiro",
        "cast": [],
        "year": 2026,
        "duration": 0,
        "country": "Argentina",
        "genres": [
            "Evento",
            "Presentación"
        ],
        "synopsis": "From Where Do You Start When Drawing a Flower?, publicado por Fireflies Press y Batalha Centro de Cinema ofrece una mirada lúdica e íntima al universo creativo del cineasta argentino Matías Piñeiro. A través de textos, fotografías, acuarelas, bocetos, notas manuscritas y fragmentos de archivo, la publicación explora las conexiones entre el cine, la literatura y la vida cotidiana. Este libro, que abarca dos décadas de trayectoria cinematográfica, se despliega como un viaje abierto a través del proceso creativo, las influencias y las colaboraciones de Piñeiro. Concebido como una vibrante constelación de imágenes e ideas, revela las inesperadas asociaciones, gestos y descubrimientos que dan forma a su obra, ofreciendo una visión del pensamiento que subyace a sus películas. Presentación a cargo de Garbiñe Ortega (editora del libro) y Matías Piñeiro (cineasta).",
        "screenings": [
            {
                "cinema": "Cine Estudio (Círculo de Bellas Artes)",
                "date": "2026-12-19",
                "time": "19:00",
                "version": "Entrada libre hasta completar aforo. Presentación"
            }
        ]
    },
    {
        "id": "todos-mienten-2009",
        "title": "Todos mienten",
        "originalTitle": "Todos mienten",
        "poster": "images/todos-mienten-2009.jpg",
        "director": "Matías Piñeiro",
        "cast": [
            "Romina Paula",
            "Pilar Gamboa",
            "María Villar",
            "Julia Martínez Rubio",
            "Julián Tello",
            "Julián Larquier Tellarini",
            "Esteban Bigliardi",
            "Esteban Lamothe"
        ],
        "year": 2009,
        "duration": 78,
        "country": "Argentina",
        "genres": [
            "Comedia"
        ],
        "synopsis": "En una ajada quinta de aires coloniales, rodeada de vegetación crecida por demás, cuatro chicas hermosas tiran al fuego objetos de madera, cuadros abstractos, recortes de diarios. Antes de esto una de ellas, Helena, la chica centro de esta película, había relatado a su pequeño grabador una historia extraña: la suya. Ella es la tataranieta (bastarda) de Domingo Faustino Sarmiento. En esa rama de la familia sólo nacieron hijas mujeres, luego de cuyo nacimiento se sucedió, en todos los casos, la muerte del progenitor masculino. En esa quinta entonces, donde también hay tres chicos hermosos, en ese lánguido verano fuera de la ciudad, es muy probable que alguien corra peligro de muerte.",
        "screenings": [
            {
                "cinema": "Cine Estudio (Círculo de Bellas Artes)",
                "date": "2026-12-19",
                "time": "20:15"
            }
        ]
    },
    {
        "id": "cometiendo-aciertos-2026",
        "title": "Cometiendo aciertos",
        "originalTitle": "Cometiendo aciertos",
        "poster": "images/cometiendo-aciertos-2026.jpg",
        "director": "Aitor Gata",
        "cast": [],
        "year": 2026,
        "duration": 0,
        "country": "España",
        "genres": [
            "Drama"
        ],
        "synopsis": "Carlos y Candela han destruido su relación exigiendo más de lo que pueden dar. Intentan cubrir el vacío que deja la otra parte desde el orgullo y la incomunicación. Cometiendo todos los aciertos de las personas que necesitan volver a encontrarse después de lo que no saben si fue un inmenso o equivocado amor.",
        "screenings": [
            {
                "cinema": "Cines Embajadores",
                "date": "2026-12-17",
                "time": "20:00",
                "version": "Embajadores Río"
            },
            {
                "cinema": "Cines Embajadores",
                "date": "2026-12-18",
                "time": "22:00",
                "version": "Embajadores Río"
            },
            {
                "cinema": "Cines Embajadores",
                "date": "2026-12-19",
                "time": "12:00",
                "version": "Embajadores Río"
            }
        ]
    },
    {
        "id": "tabu-egon-schiele-2026",
        "title": "Tabú - Egon Schiele",
        "originalTitle": "Tabù - Egon Schiele",
        "poster": "images/tabu-egon-schiele-2026.jpg",
        "director": "Michele Mally",
        "cast": [
            "Elio Grazioli",
            "Erika Carletto",
            "Romina Casagrande",
            "Elisabeth Dutz",
            "Verena Gamper",
            "Ralph Gleis",
            "Kerstin Jesse",
            "Jane Kallir"
        ],
        "year": 2026,
        "duration": 70,
        "country": "Italia",
        "genres": [
            "Documental",
            "Biográfico"
        ],
        "synopsis": "'TABÚ: EGON SCHIELE' nos invita a adentrarnos en la vida y la obra de uno de los artistas más transgresores del siglo XX. A través de los lugares que marcaron su existencia, sus relaciones personales y su vínculo con figuras como Franz Kafka, el documental explora las raíces de un universo artístico que desafió las convenciones estéticas, morales y psicológicas de su tiempo. El eterno retorno a los orígenes, la obsesión por la muerte, la fragilidad, la soledad y el deseo de comprender la propia identidad atraviesan una obra que sigue interpelándonos más de un siglo después. Porque Schiele no solo cuestionó los tabúes de su época: también nos obliga a enfrentarnos a los nuestros.",
        "screenings": [
            {
                "cinema": "Cines Verdi",
                "date": "2026-12-16",
                "time": "11:30"
            },
            {
                "cinema": "Cines Verdi",
                "date": "2026-12-16",
                "time": "18:15"
            }
        ]
    },
    {
        "id": "el-chico-los-naufragos-del-destino-1921",
        "title": "El chico + Los náufragos del destino",
        "originalTitle": "The Kid + Les naufragés du sort",
        "poster": "images/el-chico-los-naufragos-del-destino-1921.jpg",
        "director": "Charles Chaplin, René Champigny",
        "cast": [
            "Charles Chaplin",
            "Jackie Coogan",
            "Edna Purviance",
            "Carl Miller",
            "Tom Wilson",
            "Henry Bergman",
            "Lita Grey",
            "Minia Grey",
            "Thérèse Vasseur",
            "Germaine Dermoz"
        ],
        "year": 1921,
        "duration": 137,
        "country": "Estados Unidos, Francia",
        "genres": [
            "Comedia",
            "Drama",
            "Familiar"
        ],
        "synopsis": "EL CHICO (60 min): Un poco de mala gana, el vagabundo Charlot adopta a un niño de 6 años abandonado. No tarda en tomarle cariño y enseñarle algunas técnicas esenciales de supervivencia callejera. Con el tiempo los dos forman un gran equipo. Pero un día el chico enferma y los servicios sociales tratan de arrebatarle la custodia a Charlot.\n\nLOS NÁUFRAGOS DEL DESTINO (77 min): Pedro Pascal, un pintor viudo y padre devoto, vive con su hija Cristina en una villa junto al Mediterráneo. Ella está a punto de casarse con Juan de Lancry, un joven parisino de buena posición. Su romance parece inquebrantable, pero cuando el pasado sentimental oculto de Juan irrumpa en sus vidas, el destino de la pareja cambiará para siempre.",
        "screenings": [
            {
                "cinema": "Cines Verdi",
                "date": "2026-12-17",
                "time": "11:30",
                "version": "Sesión doble (Restauración CNC – Filmoteca de Catalunya)"
            },
            {
                "cinema": "Cines Verdi",
                "date": "2026-12-17",
                "time": "20:15",
                "version": "Sesión doble (Restauración CNC – Filmoteca de Catalunya)"
            }
        ]
    },
    {
        "id": "divinas-palabras-1987",
        "title": "Divinas palabras",
        "originalTitle": "Divinas palabras",
        "poster": "images/divinas-palabras-1987.jpg",
        "director": "José Luis García Sánchez",
        "cast": [
            "Ana Belén",
            "Francisco Rabal",
            "Imanol Arias",
            "Esperanza Roy",
            "Aurora Bautista",
            "Juan Echanove",
            "Nicolás Dueñas",
            "Antonio Gamero",
            "Luis Ciges",
            "Ernesto Chao",
            "Ofelia Angélica",
            "Tito García",
            "Francisco Merino"
        ],
        "year": 1987,
        "duration": 107,
        "country": "España",
        "genres": [
            "Drama"
        ],
        "synopsis": "La acción de este descarnado retrato de la naturaleza humana, basado en la obra de Valle-Inclán, transcurre en la Galicia de principios del siglo XX. Para huir de la pobreza, la esposa de un sacristán de aldea utiliza a un niño hidrocéfalo como atracción de feria. Eso la llevará a enfrentarse a su cuñada, que tiene el mismo propósito, y a meterse de lleno en un mundo en que residen las más bajas pasiones.",
        "screenings": [
            {
                "cinema": "Sala Berlanga",
                "date": "2026-12-18",
                "time": "19:30",
                "version": "Coloquio posterior con Inés París, Víctor García León, Juan Gona y Manuel Gutiérrez Aragón"
            }
        ]
    },
    {
        "id": "tirano-banderas-1993",
        "title": "Tirano Banderas",
        "originalTitle": "Tirano Banderas",
        "poster": "images/tirano-banderas-1993.jpg",
        "director": "José Luis García Sánchez",
        "cast": [
            "Gian Maria Volonté",
            "Ana Belén",
            "Fernando Guillén",
            "Juan Diego",
            "Javier Gurruchaga",
            "Manuel Bandera",
            "Enrique San Francisco",
            "Gabriela Roel",
            "Ignacio López Tarso",
            "Omar Valdés",
            "Patricio Contreras",
            "Daisy Granados",
            "Gillian Vargas",
            "María Galiana"
        ],
        "year": 1993,
        "duration": 91,
        "country": "España",
        "genres": [
            "Drama"
        ],
        "synopsis": "El dictador sudamericano Santos Banderas es un hombre solitario y amargado, que vive rodeado de intrigantes y aduladores. Las fuerzas rebeldes están cada vez mejor organizadas, y el hecho de que Santos sea el responsable de la muerte del hijo de un pobre indígena hace estallar las iras del pueblo, que convierte en un símbolo los restos del chico.",
        "screenings": [
            {
                "cinema": "Sala Berlanga",
                "date": "2026-12-19",
                "time": "18:30"
            }
        ]
    },
    {
        "id": "el-vuelo-de-la-paloma-1989",
        "title": "El vuelo de la paloma",
        "originalTitle": "El vuelo de la paloma",
        "poster": "images/el-vuelo-de-la-paloma-1989.jpg",
        "director": "José Luis García Sánchez",
        "cast": [
            "Ana Belén",
            "José Sacristán",
            "Juan Luis Galiardo",
            "Juan Echanove",
            "Miguel Rellán",
            "Antonio Resines",
            "Luis Ciges",
            "Manuel Huete",
            "José María Cañete",
            "Amparo Valle",
            "Juan de Pablos"
        ],
        "year": 1989,
        "duration": 90,
        "country": "España",
        "genres": [
            "Comedia"
        ],
        "synopsis": "Paloma, una hermosa mujer que malvive con su marido, conoce a un actor al que admira. A partir de ese momento, los limitados horizontes de su vida empiezan a ensancharse.",
        "screenings": [
            {
                "cinema": "Sala Berlanga",
                "date": "2026-12-19",
                "time": "20:30"
            }
        ]
    },
    {
        "id": "la-noche-mas-larga-1991",
        "title": "La noche más larga",
        "originalTitle": "La noche más larga",
        "poster": "images/la-noche-mas-larga-1991.jpg",
        "director": "José Luis García Sánchez",
        "cast": [
            "Juan Echanove",
            "Carmen Conesa",
            "Juan Diego",
            "Juan José Otegui",
            "Gabino Diego",
            "Fernando Guillén Cuervo",
            "Alberto Alonso",
            "Joaquín Climent",
            "Enrique Escudero",
            "Silvia Casanova",
            "María Galiana",
            "Paula Soldevila",
            "Francisco Casares",
            "Pilar Massa"
        ],
        "year": 1991,
        "duration": 93,
        "country": "España",
        "genres": [
            "Drama"
        ],
        "synopsis": "Un abogado y un fiscal militar recuerdan el juicio sumarísimo que condujo a los últimos fusilamientos decretados en 1975 por el Generalísimo Franco, poco antes de su muerte. Los acusados eran unos jóvenes pertenecientes a una organización terrorista que habían asesinado a un sargento de la Guardia Civil.",
        "screenings": [
            {
                "cinema": "Sala Berlanga",
                "date": "2026-12-17",
                "time": "18:30"
            }
        ]
    },
    {
        "id": "las-truchas-1978",
        "title": "Las truchas",
        "originalTitle": "Las truchas",
        "poster": "images/las-truchas-1978.jpg",
        "director": "José Luis García Sánchez",
        "cast": [
            "Héctor Alterio",
            "Roberto Font",
            "Lautaro Murúa",
            "Verónica Forqué",
            "Antonio Gamero",
            "Eduardo MacGregor",
            "Paloma Hurtado",
            "Mary Carrillo",
            "Luis Ciges",
            "Luis Politti",
            "Manuel Huete",
            "Juan Amigo",
            "Antonio Passy",
            "Carla Cristi",
            "Juan Sala",
            "Walter Vidarte",
            "Alfonso Vallejo",
            "Yelena Samarina",
            "Amparo Valle",
            "Antonio Requena",
            "Ofelia Angélica",
            "Carmen Arévalo",
            "Montserrat Julió",
            "María Elena Flores",
            "Irina Kuberskaya",
            "Enrique San Francisco",
            "Cristina Torres"
        ],
        "year": 1978,
        "duration": 99,
        "country": "España",
        "genres": [
            "Comedia",
            "Drama"
        ],
        "synopsis": "Un día veraniego, en un apartado restaurante, un grupo de pescadores de caña se reúnen para celebrar su banquete anual conmemorativo. Pero en esta ocasión parece como si las circunstancias se hubieran conjurado en contra de los comensales y se intentara boicotear el acto. Primero, porque cientos de gorrones incontrolados irrumpen en el local. Después, porque los empleados de la cocina se han declarado en huelga.",
        "screenings": [
            {
                "cinema": "Sala Berlanga",
                "date": "2026-12-17",
                "time": "20:30"
            }
        ]
    },
]