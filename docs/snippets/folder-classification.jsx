const paths = [
  [],
  ["GOST"],
  ["SCREEN_CAD_LIB", "FASTENERS"],
  ["GOST", "FASTENERS", "BOLTS"],
  ["GOST", "FASTENERS", "BOLTS", "M10", "DIN"],
  ["EXAMPLE_REPOSITORY"],
];

const kinds = ["LIBRARY_ROOT", "REPOSITORY", "CLASS", "SECTION", "SUBSECTION"];

export const FolderClassification = () => {
  const [index, setIndex] = useState(0);
  const segments = paths[index];
  const depth = segments.length;
  const fullPath = ["LIBRARY", ...segments].join("/");
  const fields = [
    ["LIB_Node_Type", kinds[Math.min(depth, 4)]],
    ["LIB_Full_Path", fullPath],
    ["LIB_Parent_Name", depth === 1 ? "LIBRARY" : segments[depth - 2]],
    ["LIB_Repository_Name", segments[0]],
    ["LIB_Class_Name", segments[1]],
    ["LIB_Section_Name", segments[2]],
    ["LIB_Subsection_Path", segments.slice(3).join("/")],
  ];

  return (
    <div className="my-4 rounded-lg border p-4">
      <label htmlFor="folder-classification-path" className="block font-semibold">
        Путь к папке
      </label>
      <select
        id="folder-classification-path"
        className="my-2 w-full rounded border bg-transparent p-2"
        value={index}
        onChange={(event) => setIndex(Number(event.target.value))}
      >
        {paths.map((path, position) => (
          <option value={position} key={position}>{["LIBRARY", ...path].join("/")}</option>
        ))}
      </select>
      <div aria-live="polite">
        <p>{depth >= 2 ? "Модель допускает размещение CAD." : "Модель допускает CAD начиная с уровня класса."}</p>
        <dl>
          {fields.map(([name, value]) => (
            <div className="my-2" key={name}>
              <dt><code>{name}</code></dt>
              <dd className="break-all">{value || "Не применяется"}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
};
