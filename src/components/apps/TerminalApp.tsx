import React, { useState, useRef, useEffect } from 'react';
import { useOS } from '../../context/OSContext';
import { AppId } from '../../types/os';
import { Terminal as TerminalIcon } from 'lucide-react';

export const TerminalApp: React.FC = () => {
  const { files, openApp, addFile, deleteFile, showToast } = useOS();

  const [history, setHistory] = useState<Array<{ command: string; output: React.ReactNode }>>([
    {
      command: '',
      output: (
        <div className="space-y-1 text-slate-300">
          <div>
            Last login: {new Date().toLocaleString()} on ttys001
          </div>
          <div className="text-emerald-400 font-bold">
            Type <span className="text-yellow-400">&apos;help&apos;</span> or <span className="text-yellow-400">&apos;macfetch&apos;</span> to get started.
          </div>
        </div>
      ),
    },
  ]);

  const [inputVal, setInputVal] = useState('');
  const [currentPath, setCurrentPath] = useState('~');
  const [matrixActive, setMatrixActive] = useState(false);

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim();
    if (!trimmed) return;

    const parts = trimmed.split(' ');
    const root = parts[0].toLowerCase();
    const args = parts.slice(1);

    let output: React.ReactNode = null;

    if (root === 'clear') {
      setHistory([]);
      setInputVal('');
      return;
    } else if (root === 'help') {
      output = (
        <div className="text-slate-300 space-y-1 my-1">
          <div className="text-amber-400 font-bold">Available Commands:</div>
          <div><span className="text-green-400">macfetch</span> - Display macOS system info & ASCII logo</div>
          <div><span className="text-green-400">ls</span> - List files in current directory</div>
          <div><span className="text-green-400">cat &lt;file&gt;</span> - View file content</div>
          <div><span className="text-green-400">echo &lt;text&gt;</span> - Print text</div>
          <div><span className="text-green-400">open &lt;app&gt;</span> - Launch app (e.g. safari, finder, notes)</div>
          <div><span className="text-green-400">calc &lt;math&gt;</span> - Evaluate math expression</div>
          <div><span className="text-green-400">matrix</span> - Toggle Matrix digital rain animation</div>
          <div><span className="text-green-400">clear</span> - Clear terminal screen</div>
        </div>
      );
    } else if (root === 'macfetch' || root === 'neofetch') {
      output = (
        <div className="flex items-start space-x-6 my-2 font-mono text-xs">
          <div className="text-sky-400 font-bold leading-tight">
            <pre>{`  .-'""'-.
 /   __   \\
;  /    \\  ;
|  \\____/  |
 \\        /
  '-..-'`}</pre>
          </div>
          <div className="space-y-0.5 text-slate-300">
            <div><span className="text-sky-400 font-bold">user@macbook-pro</span></div>
            <div>-------------------</div>
            <div><span className="text-yellow-400">OS:</span> macOS Sequoia 15.0 Web OS</div>
            <div><span className="text-yellow-400">Host:</span> MacBookPro18,1</div>
            <div><span className="text-yellow-400">Kernel:</span> Darwin 24.0.0</div>
            <div><span className="text-yellow-400">Uptime:</span> 12 hours, 45 mins</div>
            <div><span className="text-yellow-400">Shell:</span> zsh 5.9 (x86_64-apple-darwin)</div>
            <div><span className="text-yellow-400">Terminal:</span> macOS iTerm Web</div>
            <div><span className="text-yellow-400">Memory:</span> 1420MiB / 32768MiB</div>
          </div>
        </div>
      );
    } else if (root === 'ls') {
      output = (
        <div className="grid grid-cols-3 gap-2 text-sky-400 my-1">
          {files.map((f) => (
            <span key={f.id} className={f.type === 'folder' ? 'text-blue-400 font-bold' : 'text-slate-300'}>
              {f.name}
            </span>
          ))}
        </div>
      );
    } else if (root === 'cat') {
      const targetName = args.join(' ');
      const match = files.find((f) => f.name.toLowerCase() === targetName.toLowerCase());
      if (match) {
        output = <pre className="text-slate-200 bg-neutral-900 p-2 rounded my-1 whitespace-pre-wrap">{match.content || 'File is empty'}</pre>;
      } else {
        output = <div className="text-red-400">cat: {targetName || 'file'}: No such file or directory</div>;
      }
    } else if (root === 'echo') {
      output = <div className="text-slate-200">{args.join(' ')}</div>;
    } else if (root === 'open') {
      const appTarget = args[0]?.toLowerCase() as AppId;
      if (appTarget) {
        openApp(appTarget);
        output = <div className="text-emerald-400">Opened {appTarget}</div>;
      } else {
        output = <div className="text-red-400">Usage: open &lt;appname&gt; (e.g. safari, notes, finder)</div>;
      }
    } else if (root === 'calc') {
      try {
        const result = Function('return (' + args.join('') + ')')();
        output = <div className="text-amber-400 font-bold">= {result}</div>;
      } catch (e) {
        output = <div className="text-red-400">Error evaluating math expression</div>;
      }
    } else if (root === 'matrix') {
      setMatrixActive((prev) => !prev);
      output = <div className="text-green-400">Toggled Matrix Rain mode</div>;
    } else {
      output = <div className="text-red-400">zsh: command not found: {root}. Type &apos;help&apos; for commands.</div>;
    }

    setHistory((prev) => [...prev, { command: cmd, output }]);
    setInputVal('');
  };

  return (
    <div
      className="h-full w-full bg-neutral-950 text-green-400 font-mono text-xs p-4 overflow-y-auto select-text flex flex-col justify-between"
      onClick={() => inputRef.current?.focus()}
    >
      {/* Matrix Animation Mode */}
      {matrixActive && (
        <div className="mb-4 p-3 border border-green-500/40 rounded bg-black/60 text-emerald-400 animate-pulse">
          <code>01001000 01100101 01101100 01101100 01101111 [MATRIX ACTIVE]</code>
        </div>
      )}

      {/* History List */}
      <div className="space-y-2 flex-1">
        {history.map((item, idx) => (
          <div key={idx} className="space-y-1">
            {item.command && (
              <div className="flex items-center space-x-2 text-slate-100">
                <span className="text-sky-400 font-bold">user@macbook-pro</span>
                <span className="text-amber-400">{currentPath} %</span>
                <span>{item.command}</span>
              </div>
            )}
            <div>{item.output}</div>
          </div>
        ))}

        {/* Active Input Line */}
        <div className="flex items-center space-x-2 text-slate-100 pt-1">
          <span className="text-sky-400 font-bold">user@macbook-pro</span>
          <span className="text-amber-400">{currentPath} %</span>
          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleCommand(inputVal);
            }}
            className="flex-1 bg-transparent outline-none text-slate-100 font-mono"
            autoFocus
          />
        </div>
        <div ref={bottomRef} />
      </div>
    </div>
  );
};
