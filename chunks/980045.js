(l.d(t, { No: () => x, OT: () => E, VB: () => w, py: () => k, OY: () => q }), l(321073));
var r = l(582128),
    s = l(626551),
    n = l(635377),
    a = l.n(n),
    o = l(181370),
    i = l.n(o);
let c = new Set([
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
]);
var p = l(52133),
    h = l(856383),
    u = l(1145),
    m = l(98424),
    d = l(280164);
let g = /^[a-z0-9_+\-.#]+$/,
    f = new (a())({ max: 256 }),
    j = new (a())({ max: 256 }),
    b = (0, u.Gn)(),
    v = new Map(),
    y = {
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
    x = new Set([...c, ...Object.keys(y)]);
function k(e) {
    if (null == e) return;
    let t = e.toLowerCase();
    if (!g.test(t)) return;
    if (c.has(t)) return t;
    let l = y[t];
    if (null != l && c.has(l)) return l;
}
function w(e) {
    if (e.length > 1e4) return !1;
    for (let t of e.split("\n")) if (t.length > 1e3) return !1;
    return !0;
}
function q(e, t) {
    let l = m.m.useConfig({ location: "syntax_highlighting_message" }),
        s = (0, m.j)(e, l),
        n = (0, d.Ct)(e ?? "", s),
        a = r.use(n),
        o = (0, d.F0)(e ?? "", s),
        c = r.useMemo(() => i()(`${o}\0${e}\0${t}`), [o, e, t]),
        u = r.useCallback(
            function () {
                let l,
                    r = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : a;
                if (j.has(c)) return;
                let s = f.get(c);
                if (void 0 !== s) return s;
                if (null != r) {
                    try {
                        l = (0, d.jL)(o, "message", () => ("v1" !== o || w(t) ? r.highlightToHtml(t) : null));
                    } catch (t) {
                        (j.set(c, !0),
                            f.del(c),
                            h.A.captureException(t instanceof Error ? t : Error(String(t)), {
                                tags: { app_context: "syntax_highlighting" },
                                extra: { lang: e, engine: o },
                            }));
                        return;
                    }
                    return (f.set(c, l ?? null), l);
                }
            },
            [c, t, o, a, e],
        ),
        [g, y] = r.useState(u);
    return (
        r.useEffect(() => {
            y(u());
        }, [u]),
        r.useEffect(() => {
            let t,
                l = g?.missingInjections;
            if (null == l || 0 === l.length) return;
            let r =
                (null == (t = v.get(c)) &&
                    b(c) &&
                    ((t = (async function (e, t, l) {
                        let r = await (0, d.jr)(t, l);
                        return (v.delete(e), f.del(e), r);
                    })(c, l, o)),
                    v.set(c, t)),
                t);
            if (null == r) return;
            let a = !1;
            return (
                !(async function (t) {
                    let l = await t,
                        r = (0, d.Ct)(e ?? "", s);
                    if (!l && r === n) return;
                    let o = await r;
                    if (a) return;
                    let i = u(o);
                    y((e) =>
                        null != e &&
                        null != i &&
                        e.html === i.html &&
                        (0, p.v)(e.missingInjections, i.missingInjections)
                            ? e
                            : i,
                    );
                })(r),
                () => {
                    a = !0;
                }
            );
        }, [c, o, u, g?.missingInjections, n, e, s]),
        g?.html ?? null
    );
}
let C = Object.fromEntries(s.W$.map((e, t) => [e, `var(--custom-ansi-color-${t})`])),
    _ = (0, s.rQ)(C);
function E(e) {
    let t = {};
    (null != e.foreground && (t.color = _.value(e.foreground)),
        null != e.background && (t.backgroundColor = _.value(e.background)),
        e.decorations.has("bold") && (t.fontWeight = "bold"),
        e.decorations.has("italic") && (t.fontStyle = "italic"));
    let l = [];
    return (
        e.decorations.has("underline") && l.push("underline"),
        e.decorations.has("strikethrough") && l.push("line-through"),
        e.decorations.has("overline") && l.push("overline"),
        l.length > 0 && (t.textDecorationLine = l.join(" ")),
        Object.keys(t).length > 0 ? t : void 0
    );
}
