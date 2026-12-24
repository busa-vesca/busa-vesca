// The URL can override a saved preference without changing that preference.
export function chooseLanguage(requested,saved){
 if(requested==='en'||requested==='ru')return requested;
 return saved==='ru'?'ru':'en'
}
export const languages={
 en:{
  base:'Lunar Base',description:'Drive a lunar rover through the BUSA VESCA portfolio. Explore edge AI, computer vision and autonomous systems.',
  driveLabel:'Drive with WASD, the arrow keys or the joystick. Select a station to take the rover there.',
  soundOn:'Enable sound',soundOff:'Mute sound',full:'Enter full screen',exit:'Exit full screen',
  sections:'Portfolio sections',map:'Base map',navigation:'Navigation',home:'Return to start',
  loading:'Loading lunar base…',retry:'Reload lunar base',speed:'KM/H',drive:'Drive',space:'Space',jump:'Jump',reset:'Reset',
  stick:'Steering joystick',close:'Close',autopilot:'Autopilot',here:'You are here',unit:'m',
  greenhouse:'Greenhouse',greenTitle:'Wild strawberries',
  greenText:'The inspiration for this greenhouse grows on Earth. At Busa Vesca, I grow red and white wild strawberries (<i>Fragaria vesca</i>) in coconut coir. Cameras help me follow each plant from first flower to ripe berry.',
  greenView:'White blossoms and red and white strawberries in the lunar greenhouse',
  construction:'Construction',buildTitle:'Under construction',
  buildText:'The frame is up. A crane is lowering the next wall panel into place. What goes inside this module is still an open question.',
  buildView:'A yellow crane lifting a wall panel above the frame of a new lunar module',
  toBuild:'Visit the construction site',
  language:'Language',about:'About me',projects:'Projects',contact:'Contact',help:'Controls',
  aboutText:'<p>I build systems that bring cameras, sensors and neural networks together. I’m interested in what happens when a model leaves the lab and has to run with limited power, memory and connectivity.</p><p>My test site is a patch of wild strawberries (<i>Fragaria vesca</i>). That’s where I explore how computer vision can help track plant growth.</p>',
  toProjects:'Explore projects',launch:'Launch pad',toContact:'Visit the comms station',
  items:[
   'Cameras monitor wild strawberry plants. A Jetson Orin Nano processes the images on site using YOLO and TensorRT.',
   'An AI operator that monitors infrastructure. One test checks whether the system detects a silent sensor and notices when it comes back online.',
   'A support agent that searches a knowledge base, compares relevant passages and flags questions it lacks evidence to answer.'
  ],
  comms:'Comms station',contactText:'<p>Interested in edge AI, automation or computer vision for growing plants?</p><p>Find me on GitHub as <strong>@busa-vesca</strong> to explore my public repositories and get in touch.</p>',
  git:'Open GitHub',manual:'Rover handbook',
  instructions:[
   ['Choose a station','Tap a name, building or parking spot marked P. The rover will drive there automatically. Steer to take over.'],
   ['Drive the rover','Use W and S to move forward and reverse. Use A and D to turn. The arrow keys work too. On a phone, drag the joystick toward your destination.'],
   ['Explore the base','Park in a circle marked P to open a section. Drag the scenery sideways to look around. Press Space to jump, R to reset and M to open the map.']
  ]
 },
 ru:{
  base:'Лунная база',description:'Садись за руль лунохода и исследуй портфолио BUSA VESCA. Проекты в области Edge AI, компьютерного зрения и автономных систем.',
  driveLabel:'Для движения используй WASD, стрелки или джойстик. Выбери станцию по названию, чтобы доехать до неё автоматически.',
  soundOn:'Включить звук',soundOff:'Выключить звук',full:'На весь экран',exit:'Выйти из полноэкранного режима',
  sections:'Разделы сайта',map:'Карта базы',navigation:'Навигация',home:'Вернуться на старт',
  loading:'Загружаю лунную базу…',retry:'Перезагрузить базу',speed:'КМ/Ч',drive:'Движение',space:'Пробел',jump:'Прыжок',reset:'На старт',
  stick:'Джойстик',close:'Закрыть',autopilot:'Автопилот',here:'Вы здесь',unit:'м',
  greenhouse:'Теплица',greenTitle:'Лесная земляника',
  greenText:'У этой лунной теплицы есть земной прообраз. В проекте Busa Vesca я выращиваю красную и белую лесную землянику (<i>Fragaria vesca</i>) в кокосовом субстрате. С помощью камер слежу за кустами от первых цветков до спелых ягод.',
  greenView:'Белые цветки, красные и белые ягоды земляники в лунной теплице',
  construction:'Стройка',buildTitle:'Модуль строится',
  buildText:'Каркас уже собран. Кран опускает на место следующую стеновую панель. Что будет внутри модуля, пока решаем.',
  buildView:'Жёлтый кран держит стеновую панель над каркасом нового лунного модуля',
  toBuild:'Поехать на стройку',
  language:'Язык',about:'Обо мне',projects:'Проекты',contact:'Контакты',help:'Как управлять',
  aboutText:'<p>Собираю системы, в которых камеры, датчики и нейросети работают вместе. Мне интересно, как модель ведёт себя за пределами лаборатории, когда у неё есть ограничения по питанию, памяти и связи.</p><p>Мой полигон — земляника <i>Fragaria vesca</i>. На ней я проверяю, как компьютерное зрение помогает наблюдать за растениями.</p>',
  toProjects:'К проектам',launch:'Стартовая площадка',toContact:'К станции связи',
  items:[
   'Камеры наблюдают за земляникой. Jetson Orin Nano обрабатывает кадры на месте с помощью YOLO и TensorRT.',
   'ИИ-оператор для наблюдения за инфраструктурой. Один из тестов проверяет, заметит ли система потерю сигнала от датчика и восстановление связи.',
   'Агент поддержки ищет ответ в базе знаний, сравнивает найденные фрагменты и сообщает, когда данных недостаточно.'
  ],
  comms:'Станция связи',contactText:'<p>Интересуешься Edge AI, автоматизацией или компьютерным зрением для растений?</p><p>Мой профиль на GitHub — <strong>@busa-vesca</strong>. Там можно посмотреть открытые репозитории и найти мои ссылки для связи.</p>',
  git:'Открыть GitHub',manual:'Бортовая инструкция',
  instructions:[
   ['Выбери станцию','Нажми на название, здание или парковку P. Луноход доедет сам. Чтобы перехватить управление, начни рулить.'],
   ['Езжай сам','W и S — вперёд и назад. A и D — поворот. Стрелки тоже работают. На телефоне потяни джойстик в сторону цели.'],
   ['Исследуй базу','Заедь в круг P, чтобы открыть раздел. Потяни пейзаж вбок для обзора. Пробел — прыжок, R — на старт. Карта открывается клавишей M.']
  ]
 }
};
