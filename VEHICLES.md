# Модели автомобилей · Ночная пятёрка 4.1

Обновлено 23 декабря 2026 года. Названия марок и моделей идентифицируют автомобили. Проект не связан с производителями.

## BMW 525i E34

[BMW E34 (stance style)](https://sketchfab.com/3d-models/bmw-e34-stance-style-ffe1a3a1bcb34e0bb80f1aa41c9edb46) создал Myedsu, [диски BBS LM](https://sketchfab.com/3d-models/bbs-lm-93fbcf56ebab4be99f00b8b1246b6010) — Lexyc16. Лицензия обеих моделей [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). [Исходники и изменения BMW](Модель%20BMW.md).

## ВАЗ-2101

Модель [vaz 2101](https://sketchfab.com/3d-models/vaz-2101-8a6f1eea0c2c4a0fa8dcc793ea48c00b) создал [headless](https://sketchfab.com/headless). [Скачать исходный GLB из коллекции Objaverse](https://huggingface.co/datasets/allenai/objaverse/resolve/main/glbs/000-008/8a6f1eea0c2c4a0fa8dcc793ea48c00b.glb). Лицензия модели и её адаптации в `vaz.js` — [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

Для игры скорректированы масштаб и ориентация, уменьшено число полигонов. Выделены колёса и остекление. Обновлены материалы, светотехника и регистрационные знаки, добавлены ручки дверей, хромированные детали и элементы за стёклами.

## Mercedes-Benz S 500 W140

Источник — [drivesim-org, driving-simulator.blend](https://github.com/drivesim-org/driving-simulator.blend/tree/312e79f9c1c70b78193965b8e69934f9a77caf85/models/mb_w140). Модель MB_W140_1998_S500 и её адаптация в `w140.js` распространяются по [GNU AGPL версии 3](W140-LICENSE.txt) (AGPL-3.0-only). Сохранены [уведомления авторов](W140-NOTICE.md). Материалы предоставляются без гарантий.

В адаптации от 23 декабря 2026 года для игры удалены скрытые технические узлы, снижена плотность сетки, отделены колёса, добавлены поверхности стёкол, изменены материалы, фонари и номерные знаки. Этот файл данных можно пересобрать из открытых исходников.

- [Все исходники оригинальной модели и инструменты авторов в ZIP](https://github.com/drivesim-org/driving-simulator.blend/archive/312e79f9c1c70b78193965b8e69934f9a77caf85.zip)
- [Файл Blender](https://raw.githubusercontent.com/drivesim-org/driving-simulator.blend/312e79f9c1c70b78193965b8e69934f9a77caf85/models/mb_w140/MB_W140_1998_S500.blend) и [экспорт GLB](https://raw.githubusercontent.com/drivesim-org/driving-simulator.blend/312e79f9c1c70b78193965b8e69934f9a77caf85/models/mb_w140/export/MB_W140_1998_S500.glb)
- [Исходный код преобразования модели](https://github.com/mark222222220/night-five/blob/main/prepare_models.py) под GNU AGPL версии 3 и [исходные файлы этой игры](https://github.com/mark222222220/night-five)

## Повторная сборка

Сохрани исходные GLB ВАЗ и Mercedes в одной папке под именами `8a6f1.glb` и `mercedes.glb`. Для сборки использовался Blender 5.3.1. Из каталога исходников выполни команду ниже, заменив DIR путём к этой папке.

```sh
blender -b --factory-startup --python-exit-code 1 -P prepare_models.py -- DIR
```

Скрипт формирует отдельные данные кузова, стёкол и колеса в `vaz.js` и `w140.js`. Для веб-версии выполни `npm install` и `npm run web`. Для автономного файла выполни `npm run build`. В игре клавиша 6 открывает гараж.
