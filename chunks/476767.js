a.d(s, { pb: () => c, A: () => l });
class t extends Error {
    kind;
    constructor(e, s) {
        (super(s), (this.name = "ArboriumError"), (this.kind = e));
    }
}
function r(e, s) {
    if (0 === s.length) return [0, 0];
    let a = g.encode(s),
        t = e._malloc(a.length);
    return (e.HEAPU8.set(a, t), [t, a.length]);
}
async function n(e) {
    return e instanceof URL ? p(e) : e instanceof Uint8Array ? e : new Uint8Array(e);
}
async function i(e) {
    if ("string" == typeof e) return e;
    let s = await p(e);
    return o.decode(s);
}
async function p(e) {
    let s = await (async function () {
        return null;
    })();
    if (s) return s;
    let a = await fetch(e);
    if (!a.ok) throw new t("asset-fetch-failed", `failed to fetch ${e.href}: ${a.status} ${a.statusText}`);
    return new Uint8Array(await a.arrayBuffer());
}
let g = new TextEncoder(),
    o = new TextDecoder(),
    c = {
        ada: {
            languageId: "ada",
            languageExport: "tree_sitter_ada",
            wasm: new URL(a(205778), a.b),
            highlights: new URL(a(583283), a.b),
            locals: new URL(a(345368), a.b),
        },
        agda: {
            languageId: "agda",
            languageExport: "tree_sitter_agda",
            wasm: new URL(a(169708), a.b),
            highlights: new URL(a(837424), a.b),
        },
        asciidoc: {
            languageId: "asciidoc",
            languageExport: "tree_sitter_asciidoc",
            wasm: new URL(a(239368), a.b),
            highlights: new URL(a(530112), a.b),
        },
        asm: {
            languageId: "asm",
            languageExport: "tree_sitter_asm",
            wasm: new URL(a(19582), a.b),
            highlights: new URL(a(273848), a.b),
            injections: new URL(a(78033), a.b),
        },
        awk: {
            languageId: "awk",
            languageExport: "tree_sitter_awk",
            wasm: new URL(a(420254), a.b),
            highlights: new URL(a(431238), a.b),
        },
        bash: {
            languageId: "bash",
            languageExport: "tree_sitter_bash",
            wasm: new URL(a(309702), a.b),
            highlights: new URL(a(869773), a.b),
        },
        batch: {
            languageId: "batch",
            languageExport: "tree_sitter_batch",
            wasm: new URL(a(661194), a.b),
            highlights: new URL(a(899159), a.b),
        },
        c: {
            languageId: "c",
            languageExport: "tree_sitter_c",
            wasm: new URL(a(537518), a.b),
            highlights: new URL(a(309166), a.b),
        },
        "c-sharp": {
            languageId: "c-sharp",
            languageExport: "tree_sitter_c_sharp",
            wasm: new URL(a(596446), a.b),
            highlights: new URL(a(131451), a.b),
        },
        caddy: {
            languageId: "caddy",
            languageExport: "tree_sitter_caddy",
            wasm: new URL(a(846970), a.b),
            highlights: new URL(a(193708), a.b),
        },
        capnp: {
            languageId: "capnp",
            languageExport: "tree_sitter_capnp",
            wasm: new URL(a(315854), a.b),
            highlights: new URL(a(448201), a.b),
            injections: new URL(a(374680), a.b),
            locals: new URL(a(164366), a.b),
        },
        cedar: {
            languageId: "cedar",
            languageExport: "tree_sitter_cedar",
            wasm: new URL(a(25314), a.b),
            highlights: new URL(a(699848), a.b),
        },
        cedarschema: {
            languageId: "cedarschema",
            languageExport: "tree_sitter_cedarschema",
            wasm: new URL(a(45458), a.b),
            highlights: new URL(a(852459), a.b),
        },
        clojure: {
            languageId: "clojure",
            languageExport: "tree_sitter_clojure",
            wasm: new URL(a(486242), a.b),
            highlights: new URL(a(617739), a.b),
        },
        cmake: {
            languageId: "cmake",
            languageExport: "tree_sitter_cmake",
            wasm: new URL(a(120406), a.b),
            highlights: new URL(a(422888), a.b),
            injections: new URL(a(775617), a.b),
        },
        commonlisp: {
            languageId: "commonlisp",
            languageExport: "tree_sitter_commonlisp",
            wasm: new URL(a(294288), a.b),
            highlights: new URL(a(106874), a.b),
        },
        cpp: {
            languageId: "cpp",
            languageExport: "tree_sitter_cpp",
            wasm: new URL(a(824742), a.b),
            highlights: new URL(a(823350), a.b),
            injections: new URL(a(825347), a.b),
        },
        css: {
            languageId: "css",
            languageExport: "tree_sitter_css",
            wasm: new URL(a(911350), a.b),
            highlights: new URL(a(195520), a.b),
        },
        d: {
            languageId: "d",
            languageExport: "tree_sitter_d",
            wasm: new URL(a(815442), a.b),
            highlights: new URL(a(765251), a.b),
        },
        dart: {
            languageId: "dart",
            languageExport: "tree_sitter_dart",
            wasm: new URL(a(446400), a.b),
            highlights: new URL(a(777146), a.b),
        },
        devicetree: {
            languageId: "devicetree",
            languageExport: "tree_sitter_devicetree",
            wasm: new URL(a(979982), a.b),
            highlights: new URL(a(381801), a.b),
        },
        diff: {
            languageId: "diff",
            languageExport: "tree_sitter_diff",
            wasm: new URL(a(864684), a.b),
            highlights: new URL(a(419280), a.b),
        },
        dockerfile: {
            languageId: "dockerfile",
            languageExport: "tree_sitter_dockerfile",
            wasm: new URL(a(569542), a.b),
            highlights: new URL(a(5845), a.b),
        },
        dot: {
            languageId: "dot",
            languageExport: "tree_sitter_dot",
            wasm: new URL(a(221646), a.b),
            highlights: new URL(a(397768), a.b),
            injections: new URL(a(466273), a.b),
        },
        elisp: {
            languageId: "elisp",
            languageExport: "tree_sitter_elisp",
            wasm: new URL(a(927174), a.b),
            highlights: new URL(a(213484), a.b),
        },
        elixir: {
            languageId: "elixir",
            languageExport: "tree_sitter_elixir",
            wasm: new URL(a(859724), a.b),
            highlights: new URL(a(757872), a.b),
            injections: new URL(a(924777), a.b),
        },
        elm: {
            languageId: "elm",
            languageExport: "tree_sitter_elm",
            wasm: new URL(a(502034), a.b),
            highlights: new URL(a(679075), a.b),
            injections: new URL(a(800206), a.b),
            locals: new URL(a(531880), a.b),
        },
        erlang: {
            languageId: "erlang",
            languageExport: "tree_sitter_erlang",
            wasm: new URL(a(707704), a.b),
            highlights: new URL(a(94620), a.b),
        },
        fish: {
            languageId: "fish",
            languageExport: "tree_sitter_fish",
            wasm: new URL(a(913614), a.b),
            highlights: new URL(a(517353), a.b),
        },
        fsharp: {
            languageId: "fsharp",
            languageExport: "tree_sitter_fsharp",
            wasm: new URL(a(876270), a.b),
            highlights: new URL(a(45221), a.b),
            injections: new URL(a(220924), a.b),
            locals: new URL(a(8258), a.b),
        },
        gleam: {
            languageId: "gleam",
            languageExport: "tree_sitter_gleam",
            wasm: new URL(a(303398), a.b),
            highlights: new URL(a(252935), a.b),
            injections: new URL(a(955642), a.b),
            locals: new URL(a(918788), a.b),
        },
        glsl: {
            languageId: "glsl",
            languageExport: "tree_sitter_glsl",
            wasm: new URL(a(751006), a.b),
            highlights: new URL(a(867719), a.b),
        },
        go: {
            languageId: "go",
            languageExport: "tree_sitter_go",
            wasm: new URL(a(976198), a.b),
            highlights: new URL(a(873701), a.b),
        },
        graphql: {
            languageId: "graphql",
            languageExport: "tree_sitter_graphql",
            wasm: new URL(a(423326), a.b),
            highlights: new URL(a(1690), a.b),
        },
        groovy: {
            languageId: "groovy",
            languageExport: "tree_sitter_groovy",
            wasm: new URL(a(369814), a.b),
            highlights: new URL(a(380917), a.b),
            injections: new URL(a(673676), a.b),
        },
        haskell: {
            languageId: "haskell",
            languageExport: "tree_sitter_haskell",
            wasm: new URL(a(241154), a.b),
            highlights: new URL(a(459075), a.b),
            injections: new URL(a(788014), a.b),
            locals: new URL(a(492104), a.b),
        },
        hcl: {
            languageId: "hcl",
            languageExport: "tree_sitter_hcl",
            wasm: new URL(a(809078), a.b),
            highlights: new URL(a(996048), a.b),
        },
        hlsl: {
            languageId: "hlsl",
            languageExport: "tree_sitter_hlsl",
            wasm: new URL(a(639344), a.b),
            highlights: new URL(a(652520), a.b),
        },
        html: {
            languageId: "html",
            languageExport: "tree_sitter_html",
            wasm: new URL(a(920844), a.b),
            highlights: new URL(a(382066), a.b),
            injections: new URL(a(156775), a.b),
        },
        idris: {
            languageId: "idris",
            languageExport: "tree_sitter_idris",
            wasm: new URL(a(437906), a.b),
            highlights: new URL(a(516958), a.b),
        },
        ini: {
            languageId: "ini",
            languageExport: "tree_sitter_ini",
            wasm: new URL(a(558414), a.b),
            highlights: new URL(a(41609), a.b),
        },
        java: {
            languageId: "java",
            languageExport: "tree_sitter_java",
            wasm: new URL(a(450310), a.b),
            highlights: new URL(a(324043), a.b),
        },
        javascript: {
            languageId: "javascript",
            languageExport: "tree_sitter_javascript",
            wasm: new URL(a(810692), a.b),
            highlights: new URL(a(7336), a.b),
            injections: new URL(a(311233), a.b),
            locals: new URL(a(937423), a.b),
        },
        jinja2: {
            languageId: "jinja2",
            languageExport: "tree_sitter_jinja2",
            wasm: new URL(a(832574), a.b),
            highlights: new URL(a(717757), a.b),
        },
        jq: {
            languageId: "jq",
            languageExport: "tree_sitter_jq",
            wasm: new URL(a(170336), a.b),
            highlights: new URL(a(453534), a.b),
        },
        json: {
            languageId: "json",
            languageExport: "tree_sitter_json",
            wasm: new URL(a(658318), a.b),
            highlights: new URL(a(686761), a.b),
        },
        julia: {
            languageId: "julia",
            languageExport: "tree_sitter_julia",
            wasm: new URL(a(396150), a.b),
            highlights: new URL(a(215750), a.b),
        },
        kotlin: {
            languageId: "kotlin",
            languageExport: "tree_sitter_kotlin",
            wasm: new URL(a(951280), a.b),
            highlights: new URL(a(614310), a.b),
        },
        lean: {
            languageId: "lean",
            languageExport: "tree_sitter_lean",
            wasm: new URL(a(173530), a.b),
            highlights: new URL(a(894783), a.b),
        },
        lua: {
            languageId: "lua",
            languageExport: "tree_sitter_lua",
            wasm: new URL(a(772750), a.b),
            highlights: new URL(a(6361), a.b),
            injections: new URL(a(298408), a.b),
            locals: new URL(a(673278), a.b),
        },
        luau: {
            languageId: "luau",
            languageExport: "tree_sitter_luau",
            wasm: new URL(a(919108), a.b),
            highlights: new URL(a(840494), a.b),
            injections: new URL(a(894555), a.b),
            locals: new URL(a(966437), a.b),
        },
        markdown: {
            languageId: "markdown",
            languageExport: "tree_sitter_markdown",
            wasm: new URL(a(980228), a.b),
            highlights: new URL(a(208970), a.b),
            injections: new URL(a(533887), a.b),
        },
        markdown_inline: {
            languageId: "markdown_inline",
            languageExport: "tree_sitter_markdown_inline",
            wasm: new URL(a(843178), a.b),
            highlights: new URL(a(715524), a.b),
            injections: new URL(a(869221), a.b),
        },
        matlab: {
            languageId: "matlab",
            languageExport: "tree_sitter_matlab",
            wasm: new URL(a(694132), a.b),
            highlights: new URL(a(264682), a.b),
        },
        meson: {
            languageId: "meson",
            languageExport: "tree_sitter_meson",
            wasm: new URL(a(35502), a.b),
            highlights: new URL(a(199169), a.b),
        },
        ninja: {
            languageId: "ninja",
            languageExport: "tree_sitter_ninja",
            wasm: new URL(a(814150), a.b),
            highlights: new URL(a(659031), a.b),
        },
        nix: {
            languageId: "nix",
            languageExport: "tree_sitter_nix",
            wasm: new URL(a(32378), a.b),
            highlights: new URL(a(575876), a.b),
            injections: new URL(a(633253), a.b),
            locals: new URL(a(829603), a.b),
        },
        objc: {
            languageId: "objc",
            languageExport: "tree_sitter_objc",
            wasm: new URL(a(104462), a.b),
            highlights: new URL(a(583641), a.b),
            injections: new URL(a(392040), a.b),
            locals: new URL(a(996734), a.b),
        },
        ocaml: {
            languageId: "ocaml",
            languageExport: "tree_sitter_ocaml",
            wasm: new URL(a(339666), a.b),
            highlights: new URL(a(4447), a.b),
            locals: new URL(a(96492), a.b),
        },
        perl: {
            languageId: "perl",
            languageExport: "tree_sitter_perl",
            wasm: new URL(a(520216), a.b),
            highlights: new URL(a(12498), a.b),
            injections: new URL(a(436487), a.b),
        },
        php: {
            languageId: "php",
            languageExport: "tree_sitter_php",
            wasm: new URL(a(582570), a.b),
            highlights: new URL(a(565407), a.b),
            injections: new URL(a(774898), a.b),
        },
        postscript: {
            languageId: "postscript",
            languageExport: "tree_sitter_postscript",
            wasm: new URL(a(119312), a.b),
            highlights: new URL(a(797810), a.b),
        },
        powershell: {
            languageId: "powershell",
            languageExport: "tree_sitter_powershell",
            wasm: new URL(a(114460), a.b),
            highlights: new URL(a(637602), a.b),
        },
        prolog: {
            languageId: "prolog",
            languageExport: "tree_sitter_prolog",
            wasm: new URL(a(88728), a.b),
            highlights: new URL(a(46428), a.b),
        },
        python: {
            languageId: "python",
            languageExport: "tree_sitter_python",
            wasm: new URL(a(969198), a.b),
            highlights: new URL(a(86713), a.b),
        },
        query: {
            languageId: "query",
            languageExport: "tree_sitter_query",
            wasm: new URL(a(390606), a.b),
            highlights: new URL(a(150559), a.b),
            injections: new URL(a(431602), a.b),
        },
        r: {
            languageId: "r",
            languageExport: "tree_sitter_r",
            wasm: new URL(a(342318), a.b),
            highlights: new URL(a(831261), a.b),
            locals: new URL(a(635306), a.b),
        },
        rego: {
            languageId: "rego",
            languageExport: "tree_sitter_rego",
            wasm: new URL(a(76852), a.b),
            highlights: new URL(a(870244), a.b),
            locals: new URL(a(335171), a.b),
        },
        rescript: {
            languageId: "rescript",
            languageExport: "tree_sitter_rescript",
            wasm: new URL(a(78150), a.b),
            highlights: new URL(a(2189), a.b),
            injections: new URL(a(860228), a.b),
            locals: new URL(a(538618), a.b),
        },
        ron: {
            languageId: "ron",
            languageExport: "tree_sitter_ron",
            wasm: new URL(a(488486), a.b),
            highlights: new URL(a(492816), a.b),
        },
        ruby: {
            languageId: "ruby",
            languageExport: "tree_sitter_ruby",
            wasm: new URL(a(422278), a.b),
            highlights: new URL(a(512371), a.b),
        },
        rust: {
            languageId: "rust",
            languageExport: "tree_sitter_rust_orchard",
            wasm: new URL(a(969110), a.b),
            highlights: new URL(a(749861), a.b),
            injections: new URL(a(960956), a.b),
        },
        scala: {
            languageId: "scala",
            languageExport: "tree_sitter_scala",
            wasm: new URL(a(747150), a.b),
            highlights: new URL(a(963889), a.b),
            locals: new URL(a(169350), a.b),
        },
        scheme: {
            languageId: "scheme",
            languageExport: "tree_sitter_scheme",
            wasm: new URL(a(742876), a.b),
            highlights: new URL(a(145896), a.b),
        },
        scss: {
            languageId: "scss",
            languageExport: "tree_sitter_scss",
            wasm: new URL(a(389910), a.b),
            highlights: new URL(a(432503), a.b),
        },
        solidity: {
            languageId: "solidity",
            languageExport: "tree_sitter_solidity",
            wasm: new URL(a(551744), a.b),
            highlights: new URL(a(668558), a.b),
            locals: new URL(a(786053), a.b),
        },
        sparql: {
            languageId: "sparql",
            languageExport: "tree_sitter_sparql",
            wasm: new URL(a(610720), a.b),
            highlights: new URL(a(945742), a.b),
        },
        sql: {
            languageId: "sql",
            languageExport: "tree_sitter_sql",
            wasm: new URL(a(952342), a.b),
            highlights: new URL(a(520807), a.b),
        },
        "ssh-config": {
            languageId: "ssh-config",
            languageExport: "tree_sitter_ssh_config",
            wasm: new URL(a(313e3), a.b),
            highlights: new URL(a(536636), a.b),
            injections: new URL(a(831389), a.b),
        },
        starlark: {
            languageId: "starlark",
            languageExport: "tree_sitter_starlark",
            wasm: new URL(a(77470), a.b),
            highlights: new URL(a(519143), a.b),
            injections: new URL(a(111706), a.b),
            locals: new URL(a(105700), a.b),
        },
        styx: {
            languageId: "styx",
            languageExport: "tree_sitter_styx",
            wasm: new URL(a(63694), a.b),
            highlights: new URL(a(446086), a.b),
            injections: new URL(a(752104), a.b),
        },
        svelte: {
            languageId: "svelte",
            languageExport: "tree_sitter_svelte",
            wasm: new URL(a(593876), a.b),
            highlights: new URL(a(771056), a.b),
            injections: new URL(a(937961), a.b),
            locals: new URL(a(40039), a.b),
        },
        swift: {
            languageId: "swift",
            languageExport: "tree_sitter_swift",
            wasm: new URL(a(545810), a.b),
            highlights: new URL(a(816644), a.b),
            injections: new URL(a(970341), a.b),
            locals: new URL(a(906979), a.b),
        },
        textproto: {
            languageId: "textproto",
            languageExport: "tree_sitter_textproto",
            wasm: new URL(a(506126), a.b),
            highlights: new URL(a(247812), a.b),
        },
        thrift: {
            languageId: "thrift",
            languageExport: "tree_sitter_thrift",
            wasm: new URL(a(673600), a.b),
            highlights: new URL(a(752756), a.b),
            injections: new URL(a(754773), a.b),
            locals: new URL(a(529395), a.b),
        },
        tlaplus: {
            languageId: "tlaplus",
            languageExport: "tree_sitter_tlaplus",
            wasm: new URL(a(330442), a.b),
            highlights: new URL(a(200856), a.b),
            locals: new URL(a(248671), a.b),
        },
        toml: {
            languageId: "toml",
            languageExport: "tree_sitter_toml",
            wasm: new URL(a(935722), a.b),
            highlights: new URL(a(236127), a.b),
        },
        tsx: {
            languageId: "tsx",
            languageExport: "tree_sitter_tsx",
            wasm: new URL(a(974478), a.b),
            highlights: new URL(a(632976), a.b),
            locals: new URL(a(910279), a.b),
        },
        typescript: {
            languageId: "typescript",
            languageExport: "tree_sitter_typescript",
            wasm: new URL(a(592340), a.b),
            highlights: new URL(a(337792), a.b),
            locals: new URL(a(558423), a.b),
        },
        typst: {
            languageId: "typst",
            languageExport: "tree_sitter_typst",
            wasm: new URL(a(500302), a.b),
            highlights: new URL(a(488449), a.b),
            injections: new URL(a(294960), a.b),
        },
        verilog: {
            languageId: "verilog",
            languageExport: "tree_sitter_verilog",
            wasm: new URL(a(770766), a.b),
            highlights: new URL(a(188137), a.b),
        },
        vhdl: {
            languageId: "vhdl",
            languageExport: "tree_sitter_vhdl",
            wasm: new URL(a(326414), a.b),
            highlights: new URL(a(150705), a.b),
        },
        vim: {
            languageId: "vim",
            languageExport: "tree_sitter_vim",
            wasm: new URL(a(210022), a.b),
            highlights: new URL(a(834055), a.b),
            injections: new URL(a(891514), a.b),
        },
        vue: {
            languageId: "vue",
            languageExport: "tree_sitter_vue",
            wasm: new URL(a(190630), a.b),
            highlights: new URL(a(205499), a.b),
            injections: new URL(a(829350), a.b),
        },
        wit: {
            languageId: "wit",
            languageExport: "tree_sitter_wit",
            wasm: new URL(a(324854), a.b),
            highlights: new URL(a(627595), a.b),
            injections: new URL(a(643190), a.b),
        },
        x86asm: {
            languageId: "x86asm",
            languageExport: "tree_sitter_x86asm",
            wasm: new URL(a(385676), a.b),
            highlights: new URL(a(224870), a.b),
        },
        xml: {
            languageId: "xml",
            languageExport: "tree_sitter_xml",
            wasm: new URL(a(528274), a.b),
            highlights: new URL(a(434418), a.b),
        },
        yaml: {
            languageId: "yaml",
            languageExport: "tree_sitter_yaml",
            wasm: new URL(a(192088), a.b),
            highlights: new URL(a(794384), a.b),
        },
        yuri: {
            languageId: "yuri",
            languageExport: "tree_sitter_yuri",
            wasm: new URL(a(791064), a.b),
            highlights: new URL(a(795440), a.b),
        },
        zig: {
            languageId: "zig",
            languageExport: "tree_sitter_zig",
            wasm: new URL(a(839822), a.b),
            highlights: new URL(a(576169), a.b),
            injections: new URL(a(769208), a.b),
        },
        zsh: {
            languageId: "zsh",
            languageExport: "tree_sitter_zsh",
            wasm: new URL(a(375446), a.b),
            highlights: new URL(a(493366), a.b),
        },
    };
async function l() {
    let e = await (async function () {
            return (await a.e(621772).then(a.bind(a, 553799))).default;
        })(),
        [s, t] = await Promise.all([n(new URL(a(242655), a.b)), n(new URL(a(158881), a.b))]),
        r = await e({ wasmBinary: s }),
        i = await r.loadWebAssemblyModule(t, { loadAsync: !0 });
    return new b(r, i);
}
class b {
    host;
    abi;
    constructor(e, s) {
        ((this.host = e), (this.abi = s));
    }
    async loadGrammar(e) {
        if (!e.languageId)
            throw new t(
                "grammar-registration-failed",
                "loadGrammar: languageId is required (must match the name referenced by injection queries)",
            );
        let [s, a, p, g] = await Promise.all([
                n(e.wasm),
                i(e.highlights),
                void 0 === e.injections ? "" : i(e.injections),
                void 0 === e.locals ? "" : i(e.locals),
            ]),
            o = (function (e, s) {
                if (void 0 !== s) {
                    let a = e[s];
                    if ("function" != typeof a)
                        throw new t(
                            "grammar-language-export-missing",
                            `grammar module has no function export named ${JSON.stringify(s)}`,
                        );
                    return a;
                }
                let a = Object.keys(e).filter((s) => s.startsWith("tree_sitter_") && "function" == typeof e[s]);
                if (0 === a.length)
                    throw new t(
                        "grammar-language-export-missing",
                        "grammar module has no function export starting with tree_sitter_",
                    );
                if (a.length > 1)
                    throw new t(
                        "grammar-language-export-missing",
                        `grammar module has multiple tree_sitter_* exports: ${a.join(", ")}. Pass options.languageExport to disambiguate.`,
                    );
                return e[a[0]];
            })(await this.host.loadWebAssemblyModule(s, { loadAsync: !0 }), e.languageExport)();
        if (!o) throw new t("grammar-registration-failed", "grammar tree_sitter_* export returned null");
        let [c, l] = r(this.host, e.languageId),
            [b, d] = r(this.host, a),
            [w, h] = r(this.host, p),
            [u, x] = r(this.host, g),
            f = 0;
        try {
            f = this.abi.arborium_rt_register_grammar(o, c, l, b, d, w, h, u, x);
        } finally {
            (c && this.host._free(c), b && this.host._free(b), w && this.host._free(w), u && this.host._free(u));
        }
        if (0 === f)
            throw new t(
                "grammar-registration-failed",
                "arborium_rt_register_grammar returned 0 (query compile failure, bad language ptr, or empty name?)",
            );
        return new m(this, f, o, e.languageId);
    }
}
class m {
    runtime;
    id;
    languagePtr;
    languageId;
    #e = !1;
    constructor(e, s, a, t) {
        ((this.runtime = e), (this.id = s), (this.languagePtr = a), (this.languageId = t));
    }
    createSession() {
        this.#s();
        let e = this.runtime.abi.arborium_rt_create_session(this.id);
        if (0 === e) throw new t("session-creation-failed", `arborium_rt_create_session(${this.id}) returned 0`);
        return new d(this, e);
    }
    unregister() {
        this.#e || (this.runtime.abi.arborium_rt_unregister_grammar(this.id), (this.#e = !0));
    }
    #s() {
        if (this.#e) throw new t("grammar-registration-failed", `grammar ${this.id} has been unregistered`);
    }
}
class d {
    grammar;
    id;
    #a = !1;
    constructor(e, s) {
        ((this.grammar = e), (this.id = s));
    }
    setText(e) {
        this.#s();
        let [s, a] = r(this.grammar.runtime.host, e);
        try {
            this.grammar.runtime.abi.arborium_rt_set_text(this.id, s, a);
        } finally {
            s && this.grammar.runtime.host._free(s);
        }
    }
    parse() {
        return (
            this.#s(),
            this.#t(
                "parse-failed",
                (e, s) => this.grammar.runtime.abi.arborium_rt_parse_utf16(this.id, e, s),
                (e) => (0 === e.length ? { spans: [], injections: [], fuel_used: 0, out_of_fuel: !1 } : JSON.parse(e)),
            )
        );
    }
    highlightToSpans(e = {}) {
        this.#s();
        let s = e.maxInjectionDepth ?? 3,
            a = this.#t(
                "highlight-failed",
                (e, a) => this.grammar.runtime.abi.arborium_rt_highlight_to_spans_utf16(this.id, s, e, a),
                (e) =>
                    0 === e.length
                        ? {
                              spans: [],
                              missing_injections: [],
                              out_of_fuel_languages: [],
                              fuel_used: 0,
                              parse_fuel_used: 0,
                          }
                        : JSON.parse(e),
            );
        return {
            spans: a.spans,
            missingInjections: a.missing_injections,
            outOfFuelLanguages: a.out_of_fuel_languages,
            fuelUsed: a.fuel_used,
            parseFuelUsed: a.parse_fuel_used,
        };
    }
    highlightToHtml(e = {}) {
        this.#s();
        let s = e.maxInjectionDepth ?? 3,
            a = e.format ?? { kind: "custom-elements" },
            { host: t } = this.grammar.runtime,
            { code: n, prefix: i } = (function (e) {
                switch (e.kind) {
                    case "custom-elements":
                        return { code: 0, prefix: "" };
                    case "custom-elements-with-prefix":
                        return { code: 1, prefix: e.prefix };
                    case "class-names":
                        return { code: 2, prefix: "" };
                    case "class-names-with-prefix":
                        return { code: 3, prefix: e.prefix };
                }
            })(a),
            [p, g] = r(t, i);
        try {
            let e = this.#t(
                "highlight-failed",
                (e, a) => this.grammar.runtime.abi.arborium_rt_highlight_to_html(this.id, s, n, p, g, e, a),
                (e) =>
                    0 === e.length
                        ? {
                              html: "",
                              missing_injections: [],
                              out_of_fuel_languages: [],
                              fuel_used: 0,
                              parse_fuel_used: 0,
                          }
                        : JSON.parse(e),
            );
            return {
                html: e.html,
                missingInjections: e.missing_injections,
                outOfFuelLanguages: e.out_of_fuel_languages,
                fuelUsed: e.fuel_used,
                parseFuelUsed: e.parse_fuel_used,
            };
        } finally {
            p && t._free(p);
        }
    }
    cancel() {
        (this.#s(), this.grammar.runtime.abi.arborium_rt_cancel(this.id));
    }
    free() {
        this.#a || (this.grammar.runtime.abi.arborium_rt_free_session(this.id), (this.#a = !0));
    }
    #s() {
        if (this.#a) throw new t("session-creation-failed", `session ${this.id} has been freed`);
    }
    #t(e, s, a) {
        let { host: r, abi: n } = this.grammar.runtime,
            i = r._malloc(4),
            p = r._malloc(4);
        try {
            let g = s(i, p);
            if (0 !== g) throw new t(e, `arborium_rt call returned status ${g}`);
            let c = r.getValue(i, "i32"),
                l = r.getValue(p, "i32");
            if (0 === l) return a("");
            try {
                return a(0 === l ? "" : o.decode(r.HEAPU8.subarray(c, c + l)));
            } finally {
                n.arborium_rt_free(c, l);
            }
        } finally {
            (r._free(i), r._free(p));
        }
    }
}
