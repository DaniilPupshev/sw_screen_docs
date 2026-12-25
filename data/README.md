# Снимки и записи экрана для портала

Места для будущих снимков и записей указаны в таблице ниже. Требования к кадрам есть в реестре XLSX в корне проекта.

Когда файл готов, положите его сюда под именем из таблицы. В указанном месте страницы вставьте компонент `DocumentationMedia` из `docs/snippets/documentation-media.jsx`. Добавьте описание изображения и подпись. Для снимков используйте PNG, для записей экрана — MP4.

Запускайте портал из корня проекта:

```powershell
node .\docs\preview.mjs
```

Этот запуск копирует только файлы, указанные в метках, в служебный каталог `docs/data` и следит за изменениями в корневом `data`. Если страница уже открыта, обновите её после добавления или замены файла. Для подготовки файлов без запуска сервера используйте `node .\docs\preview.mjs --sync-only`.

Для съёмки используйте демонстрационные объекты. Скройте закрытые пути, учётные данные и названия рабочих проектов.

## Места вставки

| Страница портала | Место на странице | Файл |
| --- | --- | --- |
| `/library/users/quickstart` | После шагов поиска и вставки, перед «Если поиск не дал результата» | `pdm-library-search-filters.png`, `pdm-library-search-and-solidworks-insert.mp4` |
| `/library/users/create` | После шагов создания модели, перед ссылкой на проверку | `pdm-new-component-common-fields.png`, `pdm-first-save-and-checkin.mp4` |
| `/library/users/workflow` | После таблицы состояний | `pdm-component-state-history.png` |
| `/library/users/versions` | После пояснения о получении версий, перед ссылкой на T02 | `pdm-component-version-history.png`, `pdm-as-built-two-assemblies.mp4` |
| `/library/users/interface` | В конце вкладки «Проводник PDM» | `pdm-library-context-menu.png` |
| `/library/users/folders` | Перед «Как путь превращается в поля карточки» | `pdm-folder-card-and-diagnostics.png` |
| `/library/users/prepare-cad` | После шагов подготовки, перед «Что меняется в модели и карточке» | `screen-cad-preparation-summary.png` |
| `/library/users/references` | После шагов проверки внешних ссылок | `screen-cad-external-links-audit.png` |
| `/library/users/references` | После предупреждения в разделе об удалении связи со STEP | `solidworks-step-link-break-and-review.mp4` |
| `/library/admin/deploy` | После шагов установки, перед «Настройте рабочее место» | `pdm-administration-screen-addin.png` |
| `/library/admin/cards` | В конце раздела «Карточка папки» | `pdm-folder-card-variable-bindings.png` |
| `/library/admin/cards` | В конце раздела «Карточка CAD», перед ссылкой на алгоритм | `pdm-cad-card-configurations-and-properties.png` |
| `/library/admin/vault` | После таблицы прав на операции | `pdm-library-folder-permissions.png` |
| `/library/admin/vault` | После описания маршрута согласования, перед «Dispatch» | `pdm-library-workflow.png` |
| `/library/admin/diagnostics` | Перед «Прочитайте журнал выполнения» | `screen-folder-diagnostics-details.png` |
| `/testing/functional` | После таблицы результатов T01 | `qa-t01-component-where-used.png` |
| `/testing/workstations` | В конце T08, перед T09 | `qa-t08-two-users-checkout.mp4` |
