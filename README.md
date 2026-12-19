<!DOCTYPE html>
<html lang="en" class="dark scroll-smooth">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>MyShell Documentation</title>
  <!-- Tailwind CSS -->
  <script src="https://cdn.tailwindcss.com"></script>
  <!-- Google Fonts: Inter & JetBrains Mono -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link
    href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
    rel="stylesheet"
  />
  <script>
    tailwind.config = {
      darkMode: 'class',
      theme: {
        extend: {
          fontFamily: {
            sans: ['Inter', 'system-ui', 'sans-serif'],
            mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
          },
        },
      },
    };
  </script>
</head>
<body class="bg-slate-950 text-slate-200 font-sans antialiased selection:bg-emerald-500/30 selection:text-emerald-200 min-h-screen">
  <!-- Subtle top gradient glow -->
  <div class="pointer-events-none fixed inset-x-0 top-0 h-72 bg-gradient-to-b from-emerald-500/10 via-cyan-500/5 to-transparent"></div>

  <!-- Main Container -->
  <div class="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
    <!-- 1. Header / Title -->
    <header class="mb-12 border-b border-slate-800/80 pb-8">
      <div class="inline-flex items-center gap-2 rounded-full bg-slate-900 border border-slate-800 px-3 py-1 text-xs font-medium text-emerald-400 mb-4">
        <span class="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
        Node.js ES Module CLI
      </div>
      <h1 class="text-3xl sm:text-5xl font-bold tracking-tight text-white">
        MyShell <span class="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Documentation</span>
      </h1>
      <p class="mt-3 text-base sm:text-lg text-slate-400 max-w-2xl">
        Setup, Project Structure &amp; <code class="font-mono text-sm text-cyan-300 bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800">package.json</code> Reference
      </p>

      <!-- Quick Jump Links -->
      <nav class="mt-6 flex flex-wrap gap-2 text-xs sm:text-sm">
        <a href="#setup" class="px-3 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-emerald-400 hover:border-emerald-500/40 transition">
          Setup Shell
        </a>
        <a href="#structure" class="px-3 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-emerald-400 hover:border-emerald-500/40 transition">
          File Structure
        </a>
        <a href="#run" class="px-3 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-emerald-400 hover:border-emerald-500/40 transition">
          Run It
        </a>
        <a href="#package-notes" class="px-3 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-emerald-400 hover:border-emerald-500/40 transition">
          package.json Notes
        </a>
      </nav>
    </header>

    <main class="space-y-12">
      <!-- 2. Setup Shell (JavaScript) -->
      <section id="setup" class="scroll-mt-8">
        <div class="flex items-center gap-3 mb-4">
          <span class="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono text-xs font-semibold">01</span>
          <h2 class="text-xl sm:text-2xl font-semibold text-white">Setup Shell (JavaScript)</h2>
        </div>

        <div class="rounded-xl bg-slate-900 border border-slate-800 overflow-hidden shadow-lg shadow-black/20">
          <!-- Terminal bar -->
          <div class="flex items-center justify-between px-4 py-2.5 bg-slate-900/90 border-b border-slate-800">
            <div class="flex items-center gap-2">
              <span class="h-2.5 w-2.5 rounded-full bg-slate-700"></span>
              <span class="h-2.5 w-2.5 rounded-full bg-slate-700"></span>
              <span class="h-2.5 w-2.5 rounded-full bg-slate-700"></span>
              <span class="ml-2 text-xs font-mono text-slate-400">bash</span>
            </div>
            <button
              type="button"
              onclick="copyCode('setup-code', this)"
              class="inline-flex items-center gap-1.5 rounded-md bg-slate-800 hover:bg-slate-700 border border-slate-700 px-2.5 py-1 text-xs font-medium text-slate-200 transition active:scale-95"
              aria-label="Copy setup commands"
            >
              <svg class="h-3.5 w-3.5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              <span>Copy</span>
            </button>
          </div>
          <pre id="setup-code" class="p-4 sm:p-5 overflow-x-auto text-sm font-mono leading-relaxed text-emerald-300"><code>mkdir myshell && cd myshell
git init
npm init -y
npm pkg set type=module
npm pkg set bin.myshell=./shell.js
touch shell.js</code></pre>
        </div>
      </section>

      <!-- 3. File Structure -->
      <section id="structure" class="scroll-mt-8">
        <div class="flex items-center gap-3 mb-4">
          <span class="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 font-mono text-xs font-semibold">02</span>
          <h2 class="text-xl sm:text-2xl font-semibold text-white">File Structure</h2>
        </div>

        <div class="rounded-xl bg-slate-900 border border-slate-800 overflow-hidden shadow-lg shadow-black/20">
          <div class="flex items-center justify-between px-4 py-2.5 bg-slate-900/90 border-b border-slate-800">
            <span class="text-xs font-mono text-slate-400">project-tree</span>
            <span class="text-xs text-slate-500">ES Module Layout</span>
          </div>
          <pre class="p-4 sm:p-5 overflow-x-auto text-sm font-mono leading-relaxed text-slate-300"><code><span class="text-cyan-400 font-semibold">myshell/</span>
├── <span class="text-white">shell.js</span>            <span class="text-slate-500">entry point</span>
├── <span class="text-white">package.json</span>        <span class="text-slate-500">ES modules, bin entry, npm scripts</span>
├── <span class="text-white">README.md</span>           <span class="text-slate-500">layout and roadmap checklist</span>
├── <span class="text-cyan-400">src/</span>
│   ├── <span class="text-white">repl.js</span>         <span class="text-slate-500">readline loop, one line at a time</span>
│   ├── <span class="text-white">tokenizer.js</span>    <span class="text-slate-500">quotes and backslash escapes</span>
│   ├── <span class="text-white">executor.js</span>     <span class="text-slate-500">runs builtins or spawns external commands</span>
│   ├── <span class="text-white">builtins.js</span>     <span class="text-slate-500">exit, echo, pwd, cd, type</span>
│   └── <span class="text-white">path.js</span>         <span class="text-slate-500">PATH lookup</span>
└── <span class="text-cyan-400">test/</span>
    └── <span class="text-white">tokenizer.test.js</span></code></pre>
        </div>
      </section>

      <!-- 4. Run It -->
      <section id="run" class="scroll-mt-8">
        <div class="flex items-center gap-3 mb-4">
          <span class="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono text-xs font-semibold">03</span>
          <h2 class="text-xl sm:text-2xl font-semibold text-white">Run It</h2>
        </div>

        <div class="rounded-xl bg-slate-900 border border-slate-800 overflow-hidden shadow-lg shadow-black/20">
          <div class="flex items-center justify-between px-4 py-2.5 bg-slate-900/90 border-b border-slate-800">
            <div class="flex items-center gap-2">
              <span class="h-2.5 w-2.5 rounded-full bg-slate-700"></span>
              <span class="h-2.5 w-2.5 rounded-full bg-slate-700"></span>
              <span class="h-2.5 w-2.5 rounded-full bg-slate-700"></span>
              <span class="ml-2 text-xs font-mono text-slate-400">terminal</span>
            </div>
            <button
              type="button"
              onclick="copyCode('run-code', this)"
              class="inline-flex items-center gap-1.5 rounded-md bg-slate-800 hover:bg-slate-700 border border-slate-700 px-2.5 py-1 text-xs font-medium text-slate-200 transition active:scale-95"
              aria-label="Copy run commands"
            >
              <svg class="h-3.5 w-3.5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              <span>Copy</span>
            </button>
          </div>
          <pre id="run-code" class="p-4 sm:p-5 overflow-x-auto text-sm font-mono leading-relaxed text-emerald-300"><code>unzip myshell.zip && cd myshell
npm start        <span class="text-slate-500"># or ./shell.js</span>
npm test</code></pre>
        </div>
      </section>

      <!-- 5. MyShell – package.json Notes -->
      <section id="package-notes" class="scroll-mt-8 space-y-8">
        <div class="flex items-center gap-3 border-b border-slate-800/80 pb-3">
          <span class="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 font-mono text-xs font-semibold">04</span>
          <h2 class="text-xl sm:text-2xl font-semibold text-white">MyShell &ndash; <span class="font-mono text-cyan-300">package.json</span> Notes</h2>
        </div>

        <!-- 1. JSON Validation -->
        <div class="rounded-xl bg-slate-900 border border-slate-800 p-5 sm:p-6">
          <h3 class="text-base sm:text-lg font-semibold text-white mb-3">1. JSON Validation</h3>
          <div class="flex flex-col sm:flex-row sm:items-center gap-3">
            <span class="inline-flex w-fit items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 text-xs font-semibold text-emerald-400">
              <svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              Status: Valid JSON
            </span>
            <p class="text-sm text-slate-300">My <code class="font-mono text-xs text-cyan-300 bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800">package.json</code> is correctly structured.</p>
          </div>
        </div>

        <!-- 2. Understanding package.json Properties -->
        <div>
          <h3 class="text-base sm:text-lg font-semibold text-white mb-3">2. Understanding <code class="font-mono text-cyan-300 text-sm sm:text-base">package.json</code> Properties</h3>
          <div class="rounded-xl bg-slate-900 border border-slate-800 overflow-hidden shadow-lg shadow-black/20">
            <div class="overflow-x-auto">
              <table class="w-full text-left text-sm">
                <thead class="bg-slate-950/60 border-b border-slate-800 text-xs uppercase tracking-wider text-slate-400">
                  <tr>
                    <th scope="col" class="px-5 py-3.5 font-semibold">Property</th>
                    <th scope="col" class="px-5 py-3.5 font-semibold">Purpose</th>
                    <th scope="col" class="px-5 py-3.5 font-semibold text-right sm:text-left">Status</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-800/70">
                  <tr class="hover:bg-slate-800/40 transition">
                    <td class="px-5 py-3.5 font-mono text-cyan-300 whitespace-nowrap">$schema</td>
                    <td class="px-5 py-3.5 text-slate-300">Provides JSON editor validation and suggestions</td>
                    <td class="px-5 py-3.5 text-right sm:text-left">
                      <span class="inline-flex items-center rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 text-xs font-medium text-emerald-400">Good</span>
                    </td>
                  </tr>
                  <tr class="hover:bg-slate-800/40 transition">
                    <td class="px-5 py-3.5 font-mono text-cyan-300 whitespace-nowrap">name</td>
                    <td class="px-5 py-3.5 text-slate-300">Project name</td>
                    <td class="px-5 py-3.5 text-right sm:text-left">
                      <span class="inline-flex items-center rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 text-xs font-medium text-emerald-400">Good</span>
                    </td>
                  </tr>
                  <tr class="hover:bg-slate-800/40 transition">
                    <td class="px-5 py-3.5 font-mono text-cyan-300 whitespace-nowrap">version</td>
                    <td class="px-5 py-3.5 text-slate-300">Project version</td>
                    <td class="px-5 py-3.5 text-right sm:text-left">
                      <span class="inline-flex items-center rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 text-xs font-medium text-emerald-400">Good</span>
                    </td>
                  </tr>
                  <tr class="hover:bg-slate-800/40 transition">
                    <td class="px-5 py-3.5 font-mono text-cyan-300 whitespace-nowrap">main</td>
                    <td class="px-5 py-3.5 text-slate-300">Main entry point</td>
                    <td class="px-5 py-3.5 text-right sm:text-left">
                      <span class="inline-flex items-center rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 text-xs font-medium text-emerald-400">Good</span>
                    </td>
                  </tr>
                  <tr class="hover:bg-slate-800/40 transition">
                    <td class="px-5 py-3.5 font-mono text-cyan-300 whitespace-nowrap">scripts.start</td>
                    <td class="px-5 py-3.5 text-slate-300">Starts your shell</td>
                    <td class="px-5 py-3.5 text-right sm:text-left">
                      <span class="inline-flex items-center rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 text-xs font-medium text-emerald-400">Good</span>
                    </td>
                  </tr>
                  <tr class="hover:bg-slate-800/40 transition">
                    <td class="px-5 py-3.5 font-mono text-cyan-300 whitespace-nowrap">scripts.test</td>
                    <td class="px-5 py-3.5 text-slate-300">Runs your tests</td>
                    <td class="px-5 py-3.5 text-right sm:text-left">
                      <span class="inline-flex items-center rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 text-xs font-medium text-emerald-400">Good</span>
                    </td>
                  </tr>
                  <tr class="hover:bg-slate-800/40 transition">
                    <td class="px-5 py-3.5 font-mono text-cyan-300 whitespace-nowrap">type</td>
                    <td class="px-5 py-3.5 text-slate-300">Enables ES modules (<code class="font-mono text-xs text-slate-200">import/export</code>)</td>
                    <td class="px-5 py-3.5 text-right sm:text-left">
                      <span class="inline-flex items-center rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 text-xs font-medium text-emerald-400">Good</span>
                    </td>
                  </tr>
                  <tr class="hover:bg-slate-800/40 transition">
                    <td class="px-5 py-3.5 font-mono text-cyan-300 whitespace-nowrap">bin</td>
                    <td class="px-5 py-3.5 text-slate-300">Defines the CLI executable</td>
                    <td class="px-5 py-3.5 text-right sm:text-left">
                      <span class="inline-flex items-center rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 text-xs font-medium text-emerald-400">Good</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <!-- 3. Two Important Concepts -->
        <div>
          <h3 class="text-base sm:text-lg font-semibold text-white mb-3">3. Two Important Concepts</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <!-- Card A: main vs bin -->
            <div class="rounded-xl bg-slate-900 border border-slate-800 p-5 sm:p-6 flex flex-col justify-between hover:border-slate-700 transition">
              <div>
                <div class="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-400 mb-2">
                  Concept A
                </div>
                <h4 class="text-lg font-semibold text-white mb-4">
                  <code class="font-mono text-cyan-300">main</code> vs <code class="font-mono text-emerald-300">bin</code>
                </h4>
                <ul class="space-y-3 text-sm text-slate-300">
                  <li class="flex items-start gap-2.5">
                    <span class="mt-1 h-1.5 w-1.5 rounded-full bg-cyan-400 shrink-0"></span>
                    <span><strong class="text-white font-mono">main</strong>: Identifies the package's main module when imported.</span>
                  </li>
                  <li class="flex items-start gap-2.5">
                    <span class="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0"></span>
                    <span><strong class="text-white font-mono">bin</strong>: Defines an executable command users can run after installing or linking the package.</span>
                  </li>
                </ul>
              </div>
            </div>

            <!-- Card B: Shebang -->
            <div class="rounded-xl bg-slate-900 border border-slate-800 p-5 sm:p-6 flex flex-col justify-between hover:border-slate-700 transition">
              <div>
                <div class="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-2">
                  Concept B
                </div>
                <h4 class="text-lg font-semibold text-white mb-4">Shebang</h4>
                <div class="rounded-lg bg-slate-950 border border-slate-800 px-3.5 py-2.5 flex items-center justify-between gap-3 mb-4">
                  <code id="shebang-code" class="font-mono text-sm text-emerald-300">#!/usr/bin/env node</code>
                  <button
                    type="button"
                    onclick="copyCode('shebang-code', this)"
                    class="text-xs font-medium text-slate-400 hover:text-emerald-400 transition shrink-0"
                    aria-label="Copy shebang"
                  >
                    <span>Copy</span>
                  </button>
                </div>
                <p class="text-sm text-slate-300 leading-relaxed">
                  The shebang tells the operating system to execute the file using Node.js.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>

    <!-- Footer -->
    <footer class="mt-16 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
      <span>MyShell &middot; Node.js ES Module Shell Project</span>
      <span>Documentation Reference</span>
    </footer>
  </div>

  <!-- Copy-to-Clipboard Script (iFrame-safe fallback using execCommand) -->
  <script>
    function copyCode(elementId, buttonEl) {
      const target = document.getElementById(elementId);
      if (!target) return;

      const text = target.innerText.trim();
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();

      try {
        document.execCommand('copy');
        const label = buttonEl.querySelector('span');
        if (label) {
          const original = label.textContent;
          label.textContent = 'Copied!';
          buttonEl.classList.add('text-emerald-400');
          setTimeout(() => {
            label.textContent = original;
            buttonEl.classList.remove('text-emerald-400');
          }, 1800);
        }
      } catch (err) {
        console.error('Copy failed:', err);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  </script>
</body>
</html>
