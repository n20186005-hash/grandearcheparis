// Subtopic content for the Grande Arche de la Défense guide.
// Each topic has locale-specific slugs (French slugs follow the SEO audit's
// recommended URLs) and full content in zh/en/fr.

export type Locale = 'zh' | 'en' | 'fr' | 'es';
export type TopicKey = 'visiting' | 'rooftop-closed' | 'getting-there';

export interface TopicContent {
  title: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  sections: { heading: string; body: string; label?: string; target?: TopicKey | 'ratp' }[];
  faq: { q: string; a: string }[];
}

export interface Topic {
  key: TopicKey;
  slugs: Record<Locale, string>;
  content: Record<Locale, TopicContent>;
}

export const TOPICS: Topic[] = [
  {
    key: 'visiting',
    slugs: {
      zh: 'visiting',
      en: 'visiting-the-arche',
      fr: 'visiter-grande-arche-defense',
      es: 'visitar-la-grande-arche',
    },
    content: {
      zh: {
        title: "巴黎拉德芳斯大拱门怎么逛",
        metaTitle: "巴黎拉德芳斯大拱门｜免费广场、台阶与电梯",
        metaDescription: "到 La Défense 看大拱门，坐哪站下车？从广场拍全景无需爬台阶。查车站电梯、屋顶限制，以及去巴黎凯旋门该选哪一站。",
        intro: "在巴黎西郊的拉德芳斯（La Défense），从车站走到 Parvis 广场就能免费看到大拱门全貌。想拍下整个方框，先在广场停一停。走到台阶脚下，反而很难把两边都拍进去。",
        sections: [
          {
            heading: "从车站找广场",
            body: "坐地铁 1 号线或 RER A 到 La Défense（Grande Arche），跟着 Parvis 标识走。地图搜索 1 Parvis de La Défense, Puteaux。地铁另有一站叫 Esplanade de La Défense，离大拱门更远。",
            label: "从巴黎前往大拱门的交通指南",
            target: "getting-there",
          },
          {
            heading: "要不要上台阶？",
            body: "推婴儿车或使用轮椅，可以留在广场正面看外观。若现场允许上台阶，登上几级后转身朝巴黎方向看，沿历史轴线寻找远处的凯旋门。遇到围栏就沿开放的步道绕行。",
          },
          {
            heading: "从站台到广场的电梯",
            body: "搭 RER A 时，先查所乘方向的站台电梯，再查站厅到广场的“Salle d’échange – Parvis Sortie A”。两段设备分开列出。若有停运，出站前向站员询问替代路线。",
            label: "查 La Défense 站电梯实时状态（RATP）",
            target: "ratp",
          },
          {
            heading: "屋顶和办公入口",
            body: "屋顶观景台 Le Toit 目前不对公众开放。旧照片中的观景电梯与车站电梯用途不同。两侧办公楼的门厅也不能作为登顶通道。",
            label: "查看屋顶关闭与门票说明",
            target: "rooftop-closed",
          },
        ],
        faq: [
          {
            q: "只看大拱门要预约吗？",
            a: "在公共广场看外观无需预约或购买建筑门票。乘车到站的费用另计。",
          },
          {
            q: "不爬楼梯也能拍全景吗？",
            a: "可以。面向大拱门，在广场上找能同时看见两侧底角的位置，避开出站人流。",
          },
          {
            q: "带轮椅应查哪一段电梯？",
            a: "到站和返程的站台可能不同。除广场电梯外，分别核对两个方向的站台设备。",
          },
          {
            q: "上了室外台阶能到屋顶吗？",
            a: "不能。室外台阶只改变看广场的高度，屋顶没有开放的游客通道。",
          },
          {
            q: "想看香榭丽舍大街的凯旋门，该在哪里下车？",
            a: "选 Charles de Gaulle–Étoile。La Défense 站旁的是现代方形大拱门，两处都在地铁 1 号线和 RER A 沿线。",
          },
          {
            q: "只有半小时怎么安排？",
            a: "先在广场拍全貌，再走近看拱门内侧的结构，最后沿原路返回。赶车时先确认回站入口。",
          },
        ],
      },
      en: {
        title: "Visiting the Grande Arche at La Défense, Paris",
        metaTitle: "La Défense, Paris | Grande Arche steps, lifts and free views",
        metaDescription: "See the Grande Arche from the free public plaza. Find the right Métro stop, check lifts from the RER A platform and see why the steps won’t take you to the roof.",
        intro: "At La Défense, just west of Paris, the best place to fit the whole Grande Arche into a photo is out on the Parvis. Pause there before walking up to the steps. The closer you get, the harder it is to keep both feet of the arch in the frame.",
        sections: [
          {
            heading: "Finding the Parvis",
            body: "Take Métro 1 or RER A to La Défense (Grande Arche) and follow signs for Parvis. For a map pin, use 1 Parvis de La Défense, Puteaux. Esplanade de La Défense is a separate Métro stop farther from the arch.",
            label: "Directions from central Paris",
            target: "getting-there",
          },
          {
            heading: "What changes if you climb the steps?",
            body: "For a front view with a wheelchair or pushchair, stay on the plaza. If the steps are accessible, climb a few and turn back towards Paris. Look along the historic axis for the distant Arc de Triomphe. Follow the signed pedestrian route around any barriers.",
          },
          {
            heading: "Lifts from the RER A platform",
            body: "Check the lift for your platform direction, then look for “Salle d’échange – Parvis Sortie A” between the concourse and plaza. RATP lists these separately. If either is out of service, ask staff about a different route before leaving the station.",
            label: "Check live lift status at La Défense on RATP",
            target: "ratp",
          },
          {
            heading: "Where the public route ends",
            body: "The rooftop terrace, Le Toit, is closed to the public. The panoramic lifts in older photographs were for the rooftop visit. Station lifts serve a different purpose, and the office lobbies in the two legs offer no visitor route up.",
            label: "Roof closure and ticket information",
            target: "rooftop-closed",
          },
        ],
        faq: [
          {
            q: "Do I need a reservation?",
            a: "You can view the exterior from the public plaza without booking or paying admission. Transport fares are separate.",
          },
          {
            q: "Can I photograph the arch without climbing?",
            a: "Yes. Face the arch from the Parvis and find a spot where both lower corners are visible, clear of the station exits.",
          },
          {
            q: "Which lifts should I check for the return trip?",
            a: "Check the concourse lift and the lift for your departing platform. The platform may differ from the one you arrived on.",
          },
          {
            q: "Do the outdoor stairs lead to the roof?",
            a: "No. They give a higher view over the plaza, but there is no public route to the roof.",
          },
          {
            q: "Which stop is for the Arc de Triomphe on the Champs-Élysées?",
            a: "Use Charles de Gaulle–Étoile. La Défense serves the modern square arch. Both stations are on Métro 1 and RER A.",
          },
          {
            q: "What can I see in half an hour?",
            a: "Start with the wide view, walk closer to study the underside of the arch, then retrace your steps. Locate the station entrance first if you have a train to catch.",
          },
        ],
      },
      fr: {
        title: "Visiter la Grande Arche de La Défense, aux portes de Paris",
        metaTitle: "Grande Arche de La Défense | Parvis, marches et ascenseurs",
        metaDescription: "Où descendre pour voir la Grande Arche ? Repérez le parvis gratuit, les ascenseurs du RER A et les points de vue accessibles sans gravir les marches.",
        intro: "À La Défense, à l’ouest de Paris, prenez le temps de regarder la Grande Arche depuis le parvis avant de rejoindre le pied des marches. C’est avec un peu de recul que vous pourrez cadrer les deux pieds de l’Arche sur la même photo.",
        sections: [
          {
            heading: "De la gare au parvis",
            body: "Prenez la ligne 1 ou le RER A jusqu’à La Défense (Grande Arche), puis suivez les panneaux « Parvis ». Sur la carte, cherchez le 1 parvis de La Défense à Puteaux. La station de métro Esplanade de La Défense est plus éloignée de l’Arche.",
            label: "Itinéraire depuis Paris",
            target: "getting-there",
          },
          {
            heading: "Que voit-on depuis les marches ?",
            body: "En fauteuil ou avec une poussette, restez sur le parvis pour une vue de face. Si l’accès aux marches est libre, montez quelques degrés puis retournez-vous vers Paris. Cherchez l’Arc de Triomphe au loin sur l’axe historique. En cas de barrières, suivez le cheminement piéton indiqué.",
          },
          {
            heading: "Les ascenseurs du RER A",
            body: "Vérifiez l’ascenseur du quai selon le sens de circulation, puis celui indiqué « Salle d’échange – Parvis Sortie A ». La RATP les répertorie séparément. En cas de panne, demandez un autre itinéraire à un agent avant de quitter la gare.",
            label: "État des ascenseurs à La Défense en direct sur le site de la RATP",
            target: "ratp",
          },
          {
            heading: "Où s’arrête la visite ?",
            body: "Le Toit est fermé au public. Les ascenseurs panoramiques visibles sur les anciennes photos desservaient la terrasse. Les ascenseurs de la gare et les halls des bureaux situés dans les deux parois ne permettent pas de la rejoindre.",
            label: "Fermeture du toit et billetterie",
            target: "rooftop-closed",
          },
        ],
        faq: [
          {
            q: "Faut-il réserver pour voir l’Arche ?",
            a: "La vue depuis le parvis est gratuite et sans réservation. Le trajet en transports reste à votre charge.",
          },
          {
            q: "Peut-on photographier toute l’Arche sans monter ?",
            a: "Oui. Sur le parvis, placez-vous face à l’Arche, assez loin pour voir les deux angles inférieurs et à l’écart des sorties de gare.",
          },
          {
            q: "Quels ascenseurs vérifier pour le retour ?",
            a: "Vérifiez la liaison avec la salle d’échange et l’ascenseur du quai de départ. Le retour peut se faire sur un autre quai.",
          },
          {
            q: "L’escalier extérieur mène-t-il au toit ?",
            a: "Non. Il permet de prendre de la hauteur sur le parvis, mais aucun parcours public ne mène à la terrasse.",
          },
          {
            q: "Où descendre pour l’Arc de Triomphe des Champs-Élysées ?",
            a: "À Charles de Gaulle–Étoile. La Défense dessert la grande arche carrée moderne. La ligne 1 et le RER A desservent les deux gares.",
          },
          {
            q: "Que faire en une demi-heure ?",
            a: "Commencez par la vue d’ensemble, approchez-vous pour observer le dessous de l’Arche, puis revenez sur vos pas. Repérez d’abord l’entrée de la gare si vous avez un train à prendre.",
          },
        ],
      },
      es: {
        title: "Visitar la Grande Arche de La Défense, a las afueras de París",
        metaTitle: "Grande Arche de La Défense | Plaza, escaleras y ascensores",
        metaDescription: "Cómo ver gratis la Grande Arche desde la plaza, elegir la parada correcta y consultar los ascensores del RER A. La terraza sigue cerrada al público.",
        intro: "En La Défense, al oeste de París, detente en la plaza del Parvis antes de acercarte a la escalinata. Desde allí tendrás distancia suficiente para incluir las dos patas de la Grande Arche en una sola foto.",
        sections: [
          {
            heading: "De la estación a la plaza",
            body: "Toma la línea 1 de metro o el RER A hasta La Défense (Grande Arche) y sigue los carteles de «Parvis». Busca 1 Parvis de La Défense, Puteaux, en el mapa. La parada de metro Esplanade de La Défense queda más lejos del arco.",
            label: "Cómo llegar desde el centro de París",
            target: "getting-there",
          },
          {
            heading: "¿Merece la pena subir los escalones?",
            body: "Con silla de ruedas o carrito de bebé puedes disfrutar de la vista frontal desde la plaza. Si el paso está libre, sube unos escalones y gira hacia París. Busca a lo lejos el Arco de Triunfo en el eje histórico. Si hay vallas, sigue el recorrido peatonal señalizado.",
          },
          {
            heading: "Ascensores desde el andén del RER A",
            body: "Comprueba el ascensor de tu andén según el sentido del viaje y después el de «Salle d’échange – Parvis Sortie A», entre el vestíbulo y la plaza. La RATP los enumera por separado. Si alguno falla, consulta al personal antes de salir.",
            label: "Consultar el estado de los ascensores de La Défense en la RATP",
            target: "ratp",
          },
          {
            heading: "Hasta dónde se puede llegar",
            body: "La terraza de la azotea, Le Toit, está cerrada al público. Los ascensores panorámicos de las fotos antiguas servían para subir a la terraza. Ni los ascensores de la estación ni los vestíbulos de las oficinas dan acceso turístico a la azotea.",
            label: "Cierre de la terraza y entradas",
            target: "rooftop-closed",
          },
        ],
        faq: [
          {
            q: "¿Hace falta reservar?",
            a: "Puedes ver el exterior desde la plaza pública gratis y sin reserva. El transporte se paga aparte.",
          },
          {
            q: "¿Puedo fotografiar el arco entero sin subir escaleras?",
            a: "Sí. Busca un punto de la plaza desde el que se vean las dos esquinas inferiores, sin bloquear las salidas de la estación.",
          },
          {
            q: "¿Qué ascensores debo consultar para volver?",
            a: "Comprueba el que conecta la plaza con el vestíbulo y el del andén de salida. Es posible que vuelvas por otro andén.",
          },
          {
            q: "¿La escalinata exterior lleva a la azotea?",
            a: "No. Permite ver la plaza desde algo más arriba, pero no hay un recorrido público hasta la terraza.",
          },
          {
            q: "¿Dónde bajo para visitar el Arco de Triunfo de los Campos Elíseos?",
            a: "En Charles de Gaulle–Étoile. La Défense es la parada del arco cuadrado moderno. La línea 1 y el RER A pasan por ambas estaciones.",
          },
          {
            q: "¿Qué puedo ver en media hora?",
            a: "Empieza con la vista general, acércate para observar la cara inferior del arco y vuelve por el mismo camino. Si tienes que tomar un tren, localiza primero la entrada de la estación.",
          },
        ],
      },
    },
  },
  {
    key: 'rooftop-closed',
    slugs: {
      zh: 'rooftop-closed',
      en: 'rooftop-closed',
      fr: 'toit-grande-arche-ferme',
      es: 'terraza-grande-arche-cerrada',
    },
    content: {
      zh: {
        title: '屋顶观景台是否已关闭？',
        metaTitle: '拉德芳斯大拱门屋顶关闭：开放状态、门票与历史',
        metaDescription:
          '拉德芳斯大拱门屋顶观景台（Le Toit）自 2023 年 4 月起永久关闭，不再售票。了解关闭原因、历史与现在能参观的区域。',
        intro:
          '是的，拉德芳斯大拱门（La Grande Arche de la Défense）的屋顶观景台（Le Toit）已经关闭。自 2023 年 4 月起，顶部不再对公众开放，也没有任何登顶门票或展览可供购买。',
        sections: [
          {
            heading: '关闭时间与现状',
            body: '屋顶平台于 2023 年 4 月永久关闭，停止一切面向游客的登顶参观与展览。这一状态在法国上塞纳省旅游目的地网站与多家法国旅游信息源中均有说明。',
          },
          {
            heading: '为什么没有门票可买',
            body: '因为顶部不再对公众开放，官方渠道不出售任何“观景台门票”。任何声称可在线购买大拱门登顶票的信息都不可信，请以免误导。',
          },
          {
            heading: '现在能参观什么',
            body: '纪念碑外观、拉德芳斯广场与公共空间仍免费开放，可自由欣赏建筑与历史轴线景观。把行程放在地面，而非登顶。',
          },
          {
            heading: '一段简史',
            body: '大拱门由丹麦建筑师约翰·奥托·冯·斯普雷克森设计，1989 年 7 月 14 日法国大革命 200 周年之际揭幕。屋顶平台曾作为观景与展览空间运营，如今已关闭。',
          },
        ],
        faq: [
          {
            q: '屋顶观景台什么时候关闭的？',
            a: '自 2023 年 4 月起，拉德芳斯大拱门屋顶平台（Le Toit）已对公众永久关闭。',
          },
          {
            q: '还能买到登顶门票吗？',
            a: '不能。顶部不再开放，官方不出售任何观景台或登顶门票。请勿通过第三方购买所谓“登顶票”。',
          },
          {
            q: '关闭后还值得去吗？',
            a: '值得。建筑外观、广场与历史轴线景观完全免费，且是拉德芳斯现代建筑群的核心。建议安排地面参观与拍照。',
          },
        ],
      },
      en: {
        title: 'Is the rooftop observation deck closed?',
        metaTitle:
          'Grande Arche rooftop closed: status, tickets & history',
        metaDescription:
          'The Grande Arche de la Défense rooftop (Le Toit) has been permanently closed since April 2023 and no tickets are sold. Why it closed, its history and what you can still visit.',
        intro:
          'Yes — the rooftop terrace of the Grande Arche de la Défense (La Grande Arche), known as Le Toit, is closed. Since April 2023 the top has been permanently closed to the public, and there are no summit tickets or exhibitions to buy.',
        sections: [
          {
            heading: 'When and what changed',
            body: 'The rooftop was permanently closed in April 2023, ending all public “summit” visits and exhibitions. This status is confirmed by the Hauts-de-Seine tourism board and several French visitor-information sources.',
          },
          {
            heading: 'Why there is no ticket to buy',
            body: 'Because the top is no longer open to the public, official channels do not sell any “observation-deck” ticket. Any listing offering to buy a Grande Arche summit ticket online is not legitimate — do not rely on it.',
          },
          {
            heading: 'What you can still visit',
            body: 'The monument’s exterior, the La Défense esplanade and the public plaza remain free to explore, with views of the historic axis. Plan a ground-level visit rather than a climb.',
          },
          {
            heading: 'A short history',
            body: 'Designed by Danish architect Johan Otto von Spreckelsen, the Arche was inaugurated on 14 July 1989 for the bicentenary of the French Revolution. The rooftop later operated as a panorama and exhibition space before closing.',
          },
        ],
        faq: [
          {
            q: 'When did the rooftop close?',
            a: 'The rooftop terrace (Le Toit) of the Grande Arche de la Défense has been permanently closed to the public since April 2023.',
          },
          {
            q: 'Can I still buy a summit ticket?',
            a: 'No. The top is no longer open and official sources sell no rooftop or summit ticket. Avoid third-party “summit ticket” offers.',
          },
          {
            q: 'Is it still worth visiting after closure?',
            a: 'Yes. The exterior, the esplanade and the historic-axis views are completely free and form the centrepiece of the La Défense architecture cluster. Plan a ground-level walk and photo stop.',
          },
        ],
      },
      fr: {
        title: 'Le toit de la Grande Arche est-il fermé ?',
        metaTitle:
          'Toit de la Grande Arche fermé : état actuel, billets, depuis quand et histoire',
        metaDescription:
          'Le toit de la Grande Arche de la Défense (Le Toit) est fermé de façon permanente depuis avril 2023 : aucun billet sommet, aucune exposition. Depuis quand, pourquoi, et ce qu’on peut encore visiter gratuitement.',
        intro:
          'Oui — la terrasse du toit de la Grande Arche de la Défense (La Grande Arche), appelée Le Toit, est fermée. Depuis avril 2023, le sommet est fermé au public de façon permanente, et il n’y a ni billet « sommet » ni exposition à acheter. La bonne nouvelle : l’extérieur et l’esplanade restent totalement libres d’accès.',
        sections: [
          {
            heading: 'Depuis quand et qu’a-t-il changé',
            body: 'Le toit a été fermé de façon permanente en avril 2023, mettant fin aux visites « sommet » et aux expositions. Cette situation est confirmée par le conseil départemental des Hauts-de-Seine et plusieurs sources touristiques françaises.',
          },
          {
            heading: 'Pourquoi le toit est-il fermé ?',
            body: 'L’accès au sommet n’est plus ouvert au public et aucune réouverture n’est annoncée officiellement. Méfiez-vous des annonces tierces qui proposent un « billet sommet » : elles ne correspondent à aucun canal officiel.',
          },
          {
            heading: 'Y a-t-il un billet à acheter ?',
            body: 'Non. Le sommet n’étant plus ouvert au public, les canaux officiels ne vendent aucun billet de « belvédère » ou « sommet ». Toute offre en ligne de ce type n’est pas officielle : ne vous y fiez pas.',
          },
          {
            heading: 'Ce qu’on peut encore visiter gratuitement',
            body: 'L’extérieur du monument, l’esplanade de La Défense et la place publique restent libres d’accès, avec les vues sur l’axe historique. Privilégiez une visite au niveau du sol plutôt qu’une montée.',
          },
          {
            heading: 'Un peu d’histoire du monument et du toit',
            body: 'Conçue par l’architecte danois Johan Otto von Spreckelsen, l’Arche a été inaugurée le 14 juillet 1989 pour le bicentenaire de la Révolution française. Le toit a ensuite accueilli un belvédère et un espace d’exposition avant sa fermeture.',
          },
          {
            heading: 'Ce qu’il faut retenir de la fermeture',
            body: 'La fermeture du toit ne change rien à la visite de l’esplanade ni à la vue depuis le sol. Combinez simplement votre passage avec la découverte de l’architecture moderne de La Défense, à quelques minutes à pied.',
          },
        ],
        faq: [
          {
            q: 'Quand le toit a-t-il fermé ?',
            a: 'La terrasse du toit (Le Toit) de la Grande Arche de la Défense est fermée au public de façon permanente depuis avril 2023.',
          },
          {
            q: 'Le toit va-t-il rouvrir ?',
            a: 'Aucune réouverture n’est annoncée sur les canaux officiels. Consultez la mairie de Puteaux ou le département des Hauts-de-Seine pour toute information actualisée.',
          },
          {
            q: 'Puis-je encore acheter un billet « sommet » ?',
            a: 'Non. Le sommet n’est plus ouvert et les sources officielles ne vendent aucun billet de toit ou « sommet ». Évitez les offres tierces de « billet sommet ».',
          },
          {
            q: 'Y a-t-il une vue depuis le sol ?',
            a: 'Oui. Depuis l’esplanade et le cadre central évidé, on devine l’alignement de l’axe historique (Arc de Triomphe, Champs-Élysées, Louvre). C’est gratuit et accessible à toute heure.',
          },
          {
            q: 'Vaut-il encore la peine de venir depuis la fermeture ?',
            a: 'Oui. L’extérieur, l’esplanade et les vues sur l’axe historique sont totalement gratuits et forment le cœur du cluster d’architecture de La Défense. Prévoyez une visite au sol et une pause photo.',
          },
        ],
      },
      es: {
        title: '¿Está cerrada la terraza de La Grande Arche?',
        metaTitle: 'Terraza de La Grande Arche cerrada: estado actual, billetes, desde cuándo e historia',
        metaDescription: 'La terraza de La Grande Arche de la Défense (Le Toit) está cerrada de forma permanente desde abril de 2023: ningún billete de cima, ninguna exposición. Desde cuándo, por qué, y qué se puede visitar gratis.',
        intro: 'Sí —la terraza de La Grande Arche de la Défense (La Grande Arche), llamada Le Toit, está cerrada. Desde abril de 2023 la cima está cerrada al público de forma permanente, y no hay ni billete de cima ni exposición que comprar. La buena noticia: el exterior y la explanada siguen siendo totalmente de acceso libre.',
        sections: [
          {
            heading: 'Desde cuándo y qué ha cambiado',
            body: 'La terraza se cerró de forma permanente en abril de 2023, poniendo fin a las visitas a la cima y a las exposiciones. Esta situación está confirmada por el consejo departamental de Hauts-de-Seine y varias fuentes turísticas francesas.',
          },
          {
            heading: '¿Por qué está cerrada la terraza?',
            body: 'El acceso a la cima ya no está abierto al público y ninguna reapertura está anunciada oficialmente. Desconfía de los anuncios de terceros que proponen un billete de cima: no corresponden a ningún canal oficial.',
          },
          {
            heading: '¿Hay billete que comprar?',
            body: 'No. Como la cima ya no está abierta al público, los canales oficiales no venden ningún billete de mirador ni de cima. Cualquier oferta en línea de este tipo no es oficial: no te fíes.',
          },
          {
            heading: 'Qué se puede visitar gratis',
            body: 'El exterior del monumento, la explanada de La Défense y la plaza pública siguen de acceso libre, con las vistas sobre el eje histórico. Privilegia una visita a nivel del suelo antes que una subida.',
          },
          {
            heading: 'Un poco de historia del monumento y de la terraza',
            body: 'Diseñada por el arquitecto danés Johan Otto von Spreckelsen, la Arche fue inaugurada el 14 de julio de 1989 por el bicentenario de la Revolución francesa. La terraza acogió más tarde un mirador y un espacio de exposición antes de su cierre.',
          },
          {
            heading: 'Qué retener del cierre',
            body: 'El cierre de la terraza no cambia nada en la visita de la explanada ni en la vista desde el suelo. Simplemente combina tu paso con el descubrimiento de la arquitectura moderna de La Défense, a pocos minutos a pie.',
          },
        ],
        faq: [
          {
            q: '¿Cuándo se cerró la terraza?',
            a: 'La terraza (Le Toit) de La Grande Arche de la Défense está cerrada al público de forma permanente desde abril de 2023.',
          },
          {
            q: '¿Volverá a abrir la terraza?',
            a: 'Ninguna reapertura está anunciada en los canales oficiales. Consulta el ayuntamiento de Puteaux o el departamento de Hauts-de-Seine para información actualizada.',
          },
          {
            q: '¿Puedo comprar un billete de cima?',
            a: 'No. La cima ya no está abierta y las fuentes oficiales no venden ningún billete de terraza ni de cima. Evita las ofertas de terceros de billete de cima.',
          },
          {
            q: '¿Hay vista desde el suelo?',
            a: 'Sí. Desde la explanada y el marco central hueco se adivina la alineación del eje histórico (Arco de Triunfo, Campos Elíseos, Louvre). Es gratis y accesible a cualquier hora.',
          },
          {
            q: '¿Merece la pena venir tras el cierre?',
            a: 'Sí. El exterior, la explanada y las vistas sobre el eje histórico son totalmente gratuitos y forman el corazón del clúster de arquitectura de La Défense. Prevé una visita al nivel del suelo y una pausa para fotos.',
          },
        ],
      },
    },
  },
  {
    key: 'getting-there',
    slugs: {
      zh: 'getting-there',
      en: 'how-to-get-there',
      fr: 'comment-aller-grande-arche',
      es: 'como-llegar-grande-arche',
    },
    content: {
      zh: {
        title: '如何前往拉德芳斯大拱门',
        metaTitle: '前往拉德芳斯大拱门：地铁、RER 与交通路线',
        metaDescription:
          '怎么去拉德芳斯大拱门？地铁 1 号线或 RER A 至 La Défense – Grande Arche 最方便；本文说明从机场、市中心与圣母院的交通方式。',
        intro:
          '拉德芳斯大拱门位于巴黎西郊，交通十分便利。最推荐的方式是公共交通：地铁 1 号线或 RER A 线直达 La Défense – Grande Arche 站，出站即达拉德芳斯广场。',
        sections: [
          {
            heading: '从巴黎市中心',
            body: '在凯旋门站搭乘地铁 1 号线，于 La Défense – Grande Arche 站下车，车程约 10 分钟。这是最便捷的选择，出站穿过广场步行数分钟即到大拱门脚下。',
          },
          {
            heading: '从戴高乐机场（CDG）',
            body: '搭乘 RER B 线至 Châtelet-Les Halles，换乘 RER A 线至 La Défense，全程约 60 分钟。也可乘 Roissybus 或出租车，但公共交通更经济。',
          },
          {
            heading: '从巴黎圣母院',
            body: '乘地铁 4 号线至 Châtelet，换乘 1 号线至 La Défense – Grande Arche，全程约 30 分钟。',
          },
          {
            heading: '自驾与停车',
            body: '拉德芳斯区有多个地下停车场，但车位紧张且费用较高。为方便与环保，建议优先选择公共交通前往。',
          },
        ],
        faq: [
          {
            q: '坐地铁怎么去大拱门？',
            a: '乘地铁 1 号线（或 RER A 线）至 La Défense – Grande Arche 站，出站穿过拉德芳斯广场步行即达，从凯旋门出发约 10 分钟。',
          },
          {
            q: '从戴高乐机场要多久？',
            a: '搭乘 RER B 转 RER A 至 La Défense，全程约 60 分钟。',
          },
          {
            q: '有停车场吗？',
            a: '拉德芳斯区有地下停车场，但建议公共交通前往，更方便也更环保。',
          },
        ],
      },
      en: {
        title: 'How to get to the Grande Arche de la Défense',
        metaTitle:
          'Getting to the Grande Arche de la Défense: metro, RER & routes',
        metaDescription:
          'How to reach the Grande Arche de la Défense: Métro line 1 or RER A to La Défense – Grande Arche is easiest. Routes from the airport, city centre and Notre-Dame.',
        intro:
          'The Grande Arche de la Défense sits on the western edge of Paris with excellent transport links. Public transport is best: Métro line 1 or RER A to La Défense – Grande Arche drops you right at the esplanade.',
        sections: [
          {
            heading: 'From central Paris',
            body: 'Take Métro line 1 from Charles de Gaulle – Étoile (Arc de Triomphe) to La Défense – Grande Arche, about 10 minutes. It is the most convenient option; a short walk across the esplanade brings you to the foot of the Arche.',
          },
          {
            heading: 'From Charles de Gaulle Airport (CDG)',
            body: 'Take RER B to Châtelet-Les Halles, then change to RER A to La Défense — about 60 minutes total. Roissybus or a taxi also work, but public transport is cheaper.',
          },
          {
            heading: 'From Notre-Dame Cathedral',
            body: 'Take Métro line 4 to Châtelet, then line 1 to La Défense – Grande Arche, about 30 minutes in total.',
          },
          {
            heading: 'Driving & parking',
            body: 'La Défense has several underground car parks, but spaces are tight and priced. For convenience and the environment, public transport is recommended.',
          },
        ],
        faq: [
          {
            q: 'How do I get to the Arche by metro?',
            a: 'Take Métro line 1 (or RER A) to La Défense – Grande Arche; a short walk across the esplanade reaches the Arche. From the Arc de Triomphe it is about 10 minutes.',
          },
          {
            q: 'How long from Charles de Gaulle Airport?',
            a: 'RER B to RER A to La Défense takes about 60 minutes.',
          },
          {
            q: 'Is there parking?',
            a: 'La Défense has underground car parks, but public transport is recommended for convenience and to reduce impact.',
          },
        ],
      },
      fr: {
        title: 'Comment aller à la Grande Arche de la Défense',
        metaTitle:
          'Comment aller à la Grande Arche de la Défense : métro, RER, depuis l’aéroport et le centre de Paris',
        metaDescription:
          'Comment rejoindre la Grande Arche de la Défense : métro ligne 1 ou RER A jusqu’à La Défense – Grande Arche. Itinéraires depuis l’aéroport Charles-de-Gaulle, le centre de Paris, Notre-Dame et en voiture.',
        intro:
          'La Grande Arche de la Défense se trouve à l’ouest de Paris et est très bien desservie par les transports en commun. Le plus simple est le métro ligne 1 ou le RER A jusqu’à La Défense – Grande Arche, qui vous déposent sur l’esplanade, à quelques minutes à pied du monument.',
        sections: [
          {
            heading: 'Depuis le centre de Paris (Arc de Triomphe)',
            body: 'Prenez le métro ligne 1 depuis Charles-de-Gaulle – Étoile (Arc de Triomphe) jusqu’à La Défense – Grande Arche, environ 10 minutes. C’est l’option la plus commode ; une courte marche à travers l’esplanade mène au pied de l’Arche.',
          },
          {
            heading: 'Depuis l’aéroport Charles-de-Gaulle (CDG)',
            body: 'Prenez le RER B jusqu’à Châtelet-Les Halles, puis le RER A jusqu’à La Défense — environ 60 minutes au total. Le Roissybus ou un taxi sont possibles, mais le transport en commun est moins coûteux.',
          },
          {
            heading: 'Depuis l’aéroport d’Orly (ORY)',
            body: 'Empruntez OrlyVal jusqu’à Antony, puis le RER B jusqu’à Châtelet-Les Halles et le RER A jusqu’à La Défense — comptez 70 à 80 minutes. L’Orlybus + le métro sont une alternative.',
          },
          {
            heading: 'Depuis la cathédrale Notre-Dame',
            body: 'Prenez le métro ligne 4 jusqu’à Châtelet, puis la ligne 1 jusqu’à La Défense – Grande Arche, environ 30 minutes au total. La correspondance à Châtelet est bien signalée.',
          },
          {
            heading: 'Métro, RER, tram et bus',
            body: 'La station La Défense – Grande Arche combine le métro ligne 1, le RER A, le tramway T2 et plusieurs lignes de bus RATP. La gare est grande mais clairement fléchée vers l’esplanade et le monument.',
          },
          {
            heading: 'En voiture et stationnement',
            body: 'La Défense dispose de plusieurs parkings souterrains (dont celui du Westfield Les Quatre Temps), mais les places sont rares et payantes. Pour la commodité et l’environnement, privilégiez les transports en commun.',
          },
        ],
        faq: [
          {
            q: 'Comment aller à l’Arche en métro ?',
            a: 'Prenez le métro ligne 1 (ou le RER A) jusqu’à La Défense – Grande Arche ; une courte marche à travers l’esplanade rejoint l’Arche. Depuis l’Arc de Triomphe, comptez environ 10 minutes.',
          },
          {
            q: 'Combien de temps depuis l’aéroport Charles-de-Gaulle ?',
            a: 'RER B puis RER A jusqu’à La Défense : environ 60 minutes. Prévoyez un peu plus aux heures de pointe.',
          },
          {
            q: 'Depuis Orly, comment faire ?',
            a: 'OrlyVal + RER B jusqu’à Châtelet-Les Halles, puis RER A jusqu’à La Défense ; comptez 70 à 80 minutes au total.',
          },
          {
            q: 'Quelle est la gare la plus proche ?',
            a: 'La station La Défense – Grande Arche (RER A, métro ligne 1, tramway T2) est la plus proche ; l’Arche est à quelques minutes à pied par l’esplanade.',
          },
          {
            q: 'Y a-t-il un parking ?',
            a: 'Oui, plusieurs parkings souterrains dont celui du Westfield Les Quatre Temps. Les transports en commun restent recommandés pour la commodité et l’impact réduit.',
          },
        ],
      },
      es: {
        title: 'Cómo llegar a La Grande Arche de la Défense',
        metaTitle: 'Cómo llegar a La Grande Arche de la Défense: metro, RER, desde el aeropuerto y el centro de París',
        metaDescription: 'Cómo llegar a La Grande Arche de la Défense: metro línea 1 o RER A hasta La Défense – Grande Arche. Rutas desde el aeropuerto Charles-de-Gaulle, el centro de París, Notre-Dame y en coche.',
        intro: 'La Grande Arche de la Défense se encuentra al oeste de París y está muy bien comunicada por transporte público. Lo más sencillo es el metro línea 1 o el RER A hasta La Défense – Grande Arche, que te dejan en la explanada, a pocos minutos a pie del monumento.',
        sections: [
          {
            heading: 'Desde el centro de París (Arco de Triunfo)',
            body: 'Toma el metro línea 1 desde Charles-de-Gaulle – Étoile (Arco de Triunfo) hasta La Défense – Grande Arche, unos 10 minutos. Es la opción más cómoda; una corta caminata a través de la explanada lleva a los pies de la Arche.',
          },
          {
            heading: 'Desde el aeropuerto Charles-de-Gaulle (CDG)',
            body: 'Toma el RER B hasta Châtelet-Les Halles y luego el RER A hasta La Défense —unos 60 minutos en total. El Roissybus o un taxi también son posibles, pero el transporte público es más económico.',
          },
          {
            heading: 'Desde el aeropuerto de Orly (ORY)',
            body: 'Toma OrlyVal hasta Antony, luego el RER B hasta Châtelet-Les Halles y el RER A hasta La Défense —cuenta de 70 a 80 minutos. El Orlybus + metro son una alternativa.',
          },
          {
            heading: 'Desde la catedral de Notre-Dame',
            body: 'Toma el metro línea 4 hasta Châtelet y luego la línea 1 hasta La Défense – Grande Arche, unos 30 minutos en total. El transbordo en Châtelet está bien señalizado.',
          },
          {
            heading: 'Metro, RER, tranvía y autobús',
            body: 'La estación La Défense – Grande Arche combina el metro línea 1, el RER A, el tranvía T2 y varias líneas de autobús RATP. La estación es grande pero está claramente señalizada hacia la explanada y el monumento.',
          },
          {
            heading: 'En coche y aparcamiento',
            body: 'La Défense dispone de varios aparcamientos subterráneos (incluido el de Westfield Les Quatre Temps), pero las plazas son escasas y de pago. Por comodidad y por el entorno, privilegia el transporte público.',
          },
        ],
        faq: [
          {
            q: '¿Cómo llegar a la Arche en metro?',
            a: 'Toma el metro línea 1 (o el RER A) hasta La Défense – Grande Arche; una corta caminata a través de la explanada te acerca a la Arche. Desde el Arco de Triunfo, cuenta unos 10 minutos.',
          },
          {
            q: '¿Cuánto se tarda desde el aeropuerto Charles-de-Gaulle?',
            a: 'RER B y luego RER A hasta La Défense: unos 60 minutos. Prevé un poco más en horas punta.',
          },
          {
            q: 'Desde Orly, ¿cómo se hace?',
            a: 'OrlyVal + RER B hasta Châtelet-Les Halles, luego RER A hasta La Défense; cuenta de 70 a 80 minutos en total.',
          },
          {
            q: '¿Cuál es la estación más cercana?',
            a: 'La estación La Défense – Grande Arche (RER A, metro línea 1, tranvía T2) es la más cercana; la Arche está a pocos minutos a pie por la explanada.',
          },
          {
            q: '¿Hay aparcamiento?',
            a: 'Sí, varios aparcamientos subterráneos, incluido el de Westfield Les Quatre Temps. El transporte público sigue siendo recomendable por comodidad y menor impacto.',
          },
        ],
      },
    },
  },
];

const BASE_URL = 'https://www.grandearcheparis.com';

// Reverse lookup: locale/slug -> { topic, locale }
const SLUG_INDEX: Record<string, { topic: Topic; locale: Locale }> = {};
for (const topic of TOPICS) {
  for (const locale of Object.keys(topic.slugs) as Locale[]) {
    SLUG_INDEX[`${locale}/${topic.slugs[locale]}`] = { topic, locale };
  }
}

export function topicPath(locale: Locale, key: TopicKey): string {
  const topic = TOPICS.find((t) => t.key === key);
  if (!topic) return `/${locale}`;
  return `/${locale}/${topic.slugs[locale]}`;
}

export function resolveTopic(
  locale: string,
  slug: string,
): { topic: Topic; locale: Locale } | null {
  const hit = SLUG_INDEX[`${locale}/${slug}`];
  if (!hit) return null;
  if (hit.locale !== locale) return null;
  return hit;
}

export function topicHreflangUrls(key: TopicKey): Record<string, string> {
  const topic = TOPICS.find((t) => t.key === key)!;
  return {
    zh: `${BASE_URL}/zh/${topic.slugs.zh}`,
    en: `${BASE_URL}/en/${topic.slugs.en}`,
    fr: `${BASE_URL}/fr/${topic.slugs.fr}`,
    es: `${BASE_URL}/es/${topic.slugs.es}`,
    'x-default': `${BASE_URL}/fr/${topic.slugs.fr}`,
  };
}
