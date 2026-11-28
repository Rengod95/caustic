export function Bad({ go }: { go: () => void }) {
  return (
    <div>
      <div onClick={go}>Open</div>
      <span role="button" onClick={go}>Open</span>
      <li tabIndex={0} onClick={go}>Open</li>
      <div role="button" tabIndex={0} onClick={go} onKeyDown={go}>Open</div>
      <div role="presentation" onClick={e => e.stopPropagation()}>wrapper</div>
      <div onClick={e => { e.stopPropagation(); }}>guard</div>
      <div aria-hidden onClick={go} />
      <button type="button" onClick={go}>Open</button>
      <div onKeyDown={go}>container</div>
      <div onClick={go} onKeyDown={go}>keyboard path handled elsewhere</div>
      <div role="button" tabIndex={0} onClick={go}>Open</div>
      <a onClick={go}>Open</a>
      <a href="/next" onClick={go}>Open</a>
      <div role="option" tabIndex={-1} onClick={go}>item in a listbox</div>
      <li role="menuitem" onClick={go}>item with aria-activedescendant</li>
    </div>
  );
}
