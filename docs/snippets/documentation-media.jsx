export const DocumentationMedia = ({ file, caption, alt }) => {
  const [loadedFile, setLoadedFile] = useState(null);
  const url = "/data/" + file;

  useEffect(() => {
    const request = new AbortController();
    fetch(url, { method: "HEAD", cache: "no-store", signal: request.signal })
      .then((response) => {
        if (!request.signal.aborted && response.ok) setLoadedFile(file);
      })
      .catch(() => {});
    return () => request.abort();
  }, [file, url]);

  if (loadedFile !== file) {
    return (
      <div className="my-4 rounded-lg border p-4">
        <p><strong>{file.endsWith(".mp4") ? "Запись экрана" : "Снимок экрана"}</strong> <code>data/{file}</code></p>
        <p>{caption}</p>
      </div>
    );
  }

  return (
    <figure className="my-4">
      {file.endsWith(".mp4")
        ? <video src={url} aria-label={alt} controls preload="metadata" className="w-full rounded-lg" onError={() => setLoadedFile(null)} />
        : <img src={url} alt={alt} loading="lazy" className="w-full rounded-lg" onError={() => setLoadedFile(null)} />}
      <figcaption>{caption}</figcaption>
    </figure>
  );
};
