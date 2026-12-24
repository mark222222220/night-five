# Модели автомобилей · Ночная пятёрка 4.3

Обновлено 24 декабря 2026 года. Названия марок и моделей идентифицируют автомобили. Проект не связан с производителями.

## BMW 525i E34

[BMW E34 (stance style)](https://sketchfab.com/3d-models/bmw-e34-stance-style-ffe1a3a1bcb34e0bb80f1aa41c9edb46) создал Myedsu, [диски BBS LM](https://sketchfab.com/3d-models/bbs-lm-93fbcf56ebab4be99f00b8b1246b6010) — Lexyc16. Лицензия обеих моделей [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). [Исходники и изменения BMW](Модель%20BMW.md).

## ВАЗ-2101

[1971 Lada Vaz 2101](https://sketchfab.com/3d-models/1971-lada-vaz-2101-f0c95779843542f59744f6f83ebd1c74) · Andrasfi Games · [исходный GLB](https://huggingface.co/datasets/allenai/objaverse/resolve/main/glbs/000-075/f0c95779843542f59744f6f83ebd1c74.glb) · `f0c9577.glb` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

С версии 4.3 используется модель 1971 года. Сохранены кузовные панели, хромированные бамперы, диски, дворники, ручки, решётка и оптика. Сетка облегчена для браузера. Выделены колёса, добавлены элементы салона и номера. Файл `vaz.js` доступен под CC BY 4.0.

## ВАЗ-2121 «Нива»

[Lada Niva 1600](https://sketchfab.com/3d-models/lada-niva-1600-2121-f6f344ba44464afcaecd6e73ac59f50b) · marcteuber · [исходный GLB](https://huggingface.co/datasets/allenai/objaverse/resolve/main/glbs/000-057/f6f344ba44464afcaecd6e73ac59f50b.glb) · `f6f344b.glb` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

Дверь, капот и багажник возвращены в закрытое положение. Исходные текстуры цвета, шероховатости и нормалей упакованы в два атласа. Переработаны оптика, крепления, подкрылки и номера, выделены вращающиеся колёса. Файл `niva.js` доступен под CC BY 4.0.

## Mercedes-Benz S 500 W140

[AMG WHEEL](https://sketchfab.com/3d-models/amg-wheel-512e16add0604358bc222fa3624b0444) · Essaie · [исходный GLB](https://huggingface.co/datasets/allenai/objaverse/resolve/main/glbs/000-133/512e16add0604358bc222fa3624b0444.glb) · `512e16a.glb` · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

В версии 4.3 добавлены диски Essaie. Изменены размер, колея, боковины и центральная заглушка. Авторство и лицензия исходной модели дисков сохранены.

Источник — [drivesim-org, driving-simulator.blend](https://github.com/drivesim-org/driving-simulator.blend/tree/312e79f9c1c70b78193965b8e69934f9a77caf85/models/mb_w140). Модель MB_W140_1998_S500 и её адаптация в `w140.js` распространяются по [GNU AGPL версии 3](W140-LICENSE.txt) (AGPL-3.0-only). Сохранены [уведомления авторов](W140-NOTICE.md). Материалы предоставляются без гарантий.

В адаптации от 23 декабря 2026 года для игры удалены скрытые технические узлы, снижена плотность сетки, отделены колёса, добавлены поверхности стёкол, изменены материалы, фонари и номерные знаки. 24 декабря 2026 года повышена детализация внешних панелей, добавлены новые диски и шины, доработаны фары. Этот файл данных можно пересобрать из открытых исходников.

- [Все исходники оригинальной модели и инструменты авторов в ZIP](https://github.com/drivesim-org/driving-simulator.blend/archive/312e79f9c1c70b78193965b8e69934f9a77caf85.zip)
- [Файл Blender](https://raw.githubusercontent.com/drivesim-org/driving-simulator.blend/312e79f9c1c70b78193965b8e69934f9a77caf85/models/mb_w140/MB_W140_1998_S500.blend) и [экспорт GLB](https://raw.githubusercontent.com/drivesim-org/driving-simulator.blend/312e79f9c1c70b78193965b8e69934f9a77caf85/models/mb_w140/export/MB_W140_1998_S500.glb)
- [Исходный код преобразования модели](https://github.com/mark222222220/night-five/blob/main/prepare_models.py) под GNU AGPL версии 3 и [исходные файлы этой игры](https://github.com/mark222222220/night-five)

## Пополнение гаража 24 декабря 2026 года

Все четыре исходника и адаптации моделей доступны по лицензии [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Файлы GLB взяты из открытой коллекции Objaverse. Обработка выполнена в Blender 5.3.1.

### ВАЗ-2109

[Ancient Lada 2109 (RAW)](https://sketchfab.com/3d-models/ancient-lada-2109-raw-f79bcdfc65804d2ab525bf893ba1e420) · Nik · [исходный GLB](https://huggingface.co/datasets/allenai/objaverse/resolve/main/glbs/000-037/f79bcdfc65804d2ab525bf893ba1e420.glb) · `f79bcdf.glb` → `samara.js`

По фотоскану отобраны поперечные сечения кузова. По ним построена симметричная сетка хэтчбека. Двери и проёмы, стёкла, оптика, бамперы, диски и салон смоделированы заново. Для автономной сборки в `samara-profile.json` сохранены размеры 49 сечений по сетке предыдущей версии. Если убрать файл, сечения измеряются заново по исходному GLB. В версии 4.3 доработаны стыки панелей, уплотнения, дворники, решётка и штампованные диски.

### BMW M5 F10

[BMW M5 2012](https://sketchfab.com/3d-models/bmw-m5-2012-b767bf3e6faf46d6b4919254996cb163) · Blueky · [исходный GLB](https://huggingface.co/datasets/allenai/objaverse/resolve/main/glbs/000-135/b767bf3e6faf46d6b4919254996cb163.glb) · `b767bf3.glb` → `m5.js`

В версии 4.3 восстановлена плотность наружных панелей и оптики. Исходный протектор адаптирован под новые сдвоенные спицы, ступицы и тормозные диски. Добавлены эмблемы и световые кольца, доработаны решётки, зеркала, номера и детали за стёклами.

### Mercedes-Benz 300 D W123

[Mercedes Benz 300d w123](https://sketchfab.com/3d-models/mercedes-benz-300d-w123-8ba814a14e2e41dab69f127bdbf222d8) · lazercar · [исходный GLB](https://huggingface.co/datasets/allenai/objaverse/resolve/main/glbs/000-011/8ba814a14e2e41dab69f127bdbf222d8.glb) · `8ba814a.glb` → `w123.js`

Убрана выставочная площадка. Уменьшена плотность сетки. Разделены кузов, остекление и колёса, добавлены молдинги в материалах, салон, оптика и регистрационные знаки.

### Mercedes-Benz 300 SL

[Mercedes-Benz 300 SL Gullwing](https://sketchfab.com/3d-models/mercedes-benz-300-sl-gullwing-505241c829c540a4921533000736904e) · Lexyc16 · [исходный GLB](https://huggingface.co/datasets/allenai/objaverse/resolve/main/glbs/000-042/505241c829c540a4921533000736904e.glb) · `505241c.glb` → `gullwing.js`

Адаптированы кузов и стёкла, добавлены колёса с колпаками, освещение, номерные знаки и детали салона.

Сохрани файлы под короткими именами из списка. Скрипт `collection.py` использует `prepare_models.py` и `winter_rims.py`. Путь DIR указывает на каталог с исходными GLB. Для двух классических Mercedes используется одна команда.

```sh
blender -b --factory-startup --python-exit-code 1 -P collection.py -- DIR samara
blender -b --factory-startup --python-exit-code 1 -P collection.py -- DIR m5
blender -b --factory-startup --python-exit-code 1 -P collection.py -- DIR classic
```

## Повторная сборка ВАЗ-2101, «Нивы» и W140

Сохрани исходные модели из разделов выше под именами `f0c9577.glb`, `f6f344b.glb`, `512e16a.glb` и `mercedes.glb` (кузов W140). Сначала собери кузов Mercedes, затем установи диски. Скрипту `showroom.py` нужен доступ на запись в DIR для промежуточных текстур.

```sh
blender -b --factory-startup --python-exit-code 1 -P prepare_models.py -- DIR w140
blender -b --factory-startup --python-exit-code 1 -P showroom.py -- DIR amg
blender -b --factory-startup --python-exit-code 1 -P showroom.py -- DIR vaz
blender -b --factory-startup --python-exit-code 1 -P showroom.py -- DIR niva
```

Для веб-версии выполни `npm install` и `npm run web`. Для автономного файла выполни `npm run build`. В игре клавиша 6 открывает гараж.
