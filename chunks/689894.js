(n.d(t, { No: () => I, OT: () => y, VB: () => N, py: () => p, OY: () => C }), n(321073));
var i = n(582128),
    r = n(626551),
    a = n(635377),
    s = n.n(a),
    l = n(181370),
    o = n.n(l),
    d = n(52133),
    c = n(856383),
    u = n(873119),
    _ = n(98424),
    E = n(280164);
let A = new Set([
        "ada",
        "agda",
        "ansi",
        "asciidoc",
        "asm",
        "awk",
        "bash",
        "batch",
        "c",
        "c-sharp",
        "caddy",
        "capnp",
        "cedar",
        "cedarschema",
        "clojure",
        "cmake",
        "commonlisp",
        "cpp",
        "css",
        "d",
        "dart",
        "devicetree",
        "diff",
        "dockerfile",
        "dot",
        "elisp",
        "elixir",
        "elm",
        "erlang",
        "fish",
        "fsharp",
        "gleam",
        "glsl",
        "go",
        "graphql",
        "groovy",
        "haskell",
        "hcl",
        "hlsl",
        "html",
        "idris",
        "ini",
        "java",
        "javascript",
        "jinja2",
        "jq",
        "json",
        "julia",
        "kotlin",
        "lean",
        "lua",
        "luau",
        "markdown",
        "markdown_inline",
        "matlab",
        "meson",
        "ninja",
        "nix",
        "objc",
        "ocaml",
        "perl",
        "php",
        "postscript",
        "powershell",
        "prolog",
        "python",
        "query",
        "r",
        "rego",
        "rescript",
        "ron",
        "ruby",
        "rust",
        "scala",
        "scheme",
        "scss",
        "solidity",
        "sparql",
        "sql",
        "ssh-config",
        "starlark",
        "styx",
        "svelte",
        "swift",
        "textproto",
        "thrift",
        "tlaplus",
        "toml",
        "tsx",
        "typescript",
        "typst",
        "verilog",
        "vhdl",
        "vim",
        "vue",
        "wit",
        "x86asm",
        "xml",
        "yaml",
        "yuri",
        "zig",
        "zsh",
    ]),
    f = /^[a-z0-9_+\-.#]+$/,
    h = {
        h: "cpp",
        hpp: "cpp",
        cc: "cpp",
        cxx: "cpp",
        "c++": "cpp",
        hxx: "cpp",
        "h++": "cpp",
        hh: "cpp",
        arduino: "cpp",
        js: "javascript",
        node: "javascript",
        mjs: "javascript",
        cjs: "javascript",
        jsx: "javascript",
        ts: "typescript",
        mts: "typescript",
        cts: "typescript",
        rs: "rust",
        cs: "c-sharp",
        csharp: "c-sharp",
        "c#": "c-sharp",
        yml: "yaml",
        docker: "dockerfile",
        gql: "graphql",
        hbs: "html",
        htm: "html",
        xhtml: "html",
        handlebars: "html",
        "html.hbs": "html",
        "html.handlebars": "html",
        htmlbars: "html",
        erb: "html",
        twig: "html",
        craftcms: "html",
        xsl: "xml",
        rss: "xml",
        atom: "xml",
        xsd: "xml",
        plist: "xml",
        svg: "xml",
        mathml: "xml",
        xjb: "xml",
        wsf: "xml",
        less: "css",
        kt: "kotlin",
        kts: "kotlin",
        pl: "perl",
        pm: "perl",
        ps: "powershell",
        ps1: "powershell",
        psm1: "powershell",
        psd1: "powershell",
        pwsh: "powershell",
        tf: "hcl",
        tfvars: "hcl",
        sh: "bash",
        shell: "bash",
        console: "bash",
        shellsession: "bash",
        ex: "elixir",
        exs: "elixir",
        erl: "erlang",
        hs: "haskell",
        fs: "fsharp",
        "f#": "fsharp",
        ml: "ocaml",
        mli: "ocaml",
        sml: "ocaml",
        re: "rescript",
        reasonml: "rescript",
        scm: "scheme",
        rkt: "scheme",
        clj: "clojure",
        edn: "clojure",
        rb: "ruby",
        cr: "ruby",
        crystal: "ruby",
        gemspec: "ruby",
        podspec: "ruby",
        irb: "ruby",
        thor: "ruby",
        v: "verilog",
        sv: "verilog",
        svh: "verilog",
        objectivec: "objc",
        mm: "objc",
        "obj-c": "objc",
        "obj-c++": "objc",
        "objective-c++": "objc",
        dos: "batch",
        bat: "batch",
        cmd: "batch",
        lisp: "commonlisp",
        capnproto: "capnp",
        dts: "devicetree",
        adoc: "asciidoc",
        patch: "diff",
        golang: "go",
        jinja: "jinja2",
        django: "jinja2",
        jsp: "java",
        nixos: "nix",
        arm: "asm",
        mips: "asm",
        armasm: "asm",
        mipsasm: "asm",
        avrasm: "asm",
        pgsql: "sql",
        postgres: "sql",
        postgresql: "sql",
        n1ql: "sql",
        gradle: "groovy",
        "php-template": "php",
        "cmake.in": "cmake",
        md: "markdown",
        mkdown: "markdown",
        mkd: "markdown",
        py: "python",
        gyp: "python",
        ipython: "python",
        jsonc: "json",
        "python-repl": "python",
        pycon: "python",
        "node-repl": "javascript",
        "clojure-repl": "clojure",
        "erlang-repl": "erlang",
        "julia-repl": "julia",
        jldoctest: "julia",
    },
    I = new Set([...A, ...Object.keys(h)]);
function p(e) {
    if (null == e) return;
    let t = e.toLowerCase();
    if (!f.test(t)) return;
    if (A.has(t)) return t;
    let n = h[t];
    if (null != n && A.has(n)) return n;
}
let m = new (s())({ max: 256 }),
    g = new (s())({ max: 256 }),
    T = (0, u.Gn)(),
    S = new Map();
function N(e) {
    if (e.length > 1e4) return !1;
    for (let t of e.split("\n")) if (t.length > 1e3) return !1;
    return !0;
}
function C(e, t) {
    let n = _.mC.useConfig({ location: "syntax_highlighting_message" }),
        r = (0, _.js)(e, n),
        a = (0, E.Ct)(e ?? "", r),
        s = i.use(a),
        l = (0, E.F0)(e ?? "", r),
        u = i.useMemo(() => o()(`${l}\0${e}\0${t}`), [l, e, t]),
        A = i.useCallback(
            function () {
                let n,
                    i = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : s;
                if (g.has(u)) return;
                let r = m.get(u);
                if (void 0 !== r) return r;
                if (null != i) {
                    try {
                        n = (0, _.jL)(l, "message", () => ("v1" !== l || N(t) ? i.highlightToHtml(t) : null));
                    } catch (t) {
                        (g.set(u, !0),
                            m.del(u),
                            c.A.captureException(t instanceof Error ? t : Error(String(t)), {
                                tags: { app_context: "syntax_highlighting" },
                                extra: { lang: e, engine: l },
                            }));
                        return;
                    }
                    return (m.set(u, n ?? null), n);
                }
            },
            [u, t, l, s, e],
        ),
        [f, h] = i.useState(A);
    return (
        i.useEffect(() => {
            h(A());
        }, [A]),
        i.useEffect(() => {
            let t,
                n = f?.missingInjections;
            if (null == n || 0 === n.length) return;
            let i =
                (null == (t = S.get(u)) &&
                    T(u) &&
                    ((t = (async function (e, t, n) {
                        let i = await (0, E.jr)(t, n);
                        return (S.delete(e), m.del(e), i);
                    })(u, n, l)),
                    S.set(u, t)),
                t);
            if (null == i) return;
            let s = !1;
            return (
                !(async function (t) {
                    let n = await t,
                        i = (0, E.Ct)(e ?? "", r);
                    if (!n && i === a) return;
                    let l = await i;
                    if (s) return;
                    let o = A(l);
                    h((e) =>
                        null != e &&
                        null != o &&
                        e.html === o.html &&
                        (0, d.v)(e.missingInjections, o.missingInjections)
                            ? e
                            : o,
                    );
                })(i),
                () => {
                    s = !0;
                }
            );
        }, [u, l, A, f?.missingInjections, a, e, r]),
        f?.html ?? null
    );
}
let O = Object.fromEntries(r.W$.map((e, t) => [e, `var(--custom-ansi-color-${t})`])),
    R = (0, r.rQ)(O);
function y(e) {
    let t = {};
    (null != e.foreground && (t.color = R.value(e.foreground)),
        null != e.background && (t.backgroundColor = R.value(e.background)),
        e.decorations.has("bold") && (t.fontWeight = "bold"),
        e.decorations.has("italic") && (t.fontStyle = "italic"));
    let n = [];
    return (
        e.decorations.has("underline") && n.push("underline"),
        e.decorations.has("strikethrough") && n.push("line-through"),
        e.decorations.has("overline") && n.push("overline"),
        n.length > 0 && (t.textDecorationLine = n.join(" ")),
        Object.keys(t).length > 0 ? t : void 0
    );
}
