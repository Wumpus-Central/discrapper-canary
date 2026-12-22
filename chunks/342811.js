r.d(t, { pb: () => c, A: () => d });
class n extends Error {
    kind;
    constructor(e, t) {
        (super(t), (this.name = "ArboriumError"), (this.kind = e));
    }
}
function i(e, t) {
    if (0 === t.length) return [0, 0];
    let r = l.encode(t),
        n = e._malloc(r.length);
    return (e.HEAPU8.set(r, n), [n, r.length]);
}
async function a(e) {
    return e instanceof URL ? s(e) : e instanceof Uint8Array ? e : new Uint8Array(e);
}
async function o(e) {
    if ("string" == typeof e) return e;
    let t = await s(e);
    return u.decode(t);
}
async function s(e) {
    let t = await (async function () {
        return null;
    })();
    if (t) return t;
    let r = await fetch(e);
    if (!r.ok) throw new n("asset-fetch-failed", `failed to fetch ${e.href}: ${r.status} ${r.statusText}`);
    return new Uint8Array(await r.arrayBuffer());
}
let l = new TextEncoder(),
    u = new TextDecoder(),
    c = {
        ada: {
            languageId: "ada",
            languageExport: "tree_sitter_ada",
            wasm: new URL(r(485738), r.b),
            highlights: new URL(r(402971), r.b),
            locals: new URL(r(339696), r.b),
        },
        agda: {
            languageId: "agda",
            languageExport: "tree_sitter_agda",
            wasm: new URL(r(921956), r.b),
            highlights: new URL(r(625768), r.b),
        },
        asciidoc: {
            languageId: "asciidoc",
            languageExport: "tree_sitter_asciidoc",
            wasm: new URL(r(359616), r.b),
            highlights: new URL(r(896808), r.b),
        },
        asm: {
            languageId: "asm",
            languageExport: "tree_sitter_asm",
            wasm: new URL(r(698006), r.b),
            highlights: new URL(r(771216), r.b),
            injections: new URL(r(523273), r.b),
        },
        awk: {
            languageId: "awk",
            languageExport: "tree_sitter_awk",
            wasm: new URL(r(284886), r.b),
            highlights: new URL(r(471006), r.b),
        },
        bash: {
            languageId: "bash",
            languageExport: "tree_sitter_bash",
            wasm: new URL(r(317182), r.b),
            highlights: new URL(r(920021), r.b),
        },
        batch: {
            languageId: "batch",
            languageExport: "tree_sitter_batch",
            wasm: new URL(r(21602), r.b),
            highlights: new URL(r(494095), r.b),
        },
        c: {
            languageId: "c",
            languageExport: "tree_sitter_c",
            wasm: new URL(r(68966), r.b),
            highlights: new URL(r(448758), r.b),
        },
        "c-sharp": {
            languageId: "c-sharp",
            languageExport: "tree_sitter_c_sharp",
            wasm: new URL(r(418166), r.b),
            highlights: new URL(r(46243), r.b),
        },
        caddy: {
            languageId: "caddy",
            languageExport: "tree_sitter_caddy",
            wasm: new URL(r(442642), r.b),
            highlights: new URL(r(248132), r.b),
        },
        capnp: {
            languageId: "capnp",
            languageExport: "tree_sitter_capnp",
            wasm: new URL(r(698790), r.b),
            highlights: new URL(r(807297), r.b),
            injections: new URL(r(130160), r.b),
            locals: new URL(r(377270), r.b),
        },
        cedar: {
            languageId: "cedar",
            languageExport: "tree_sitter_cedar",
            wasm: new URL(r(835674), r.b),
            highlights: new URL(r(787856), r.b),
        },
        cedarschema: {
            languageId: "cedarschema",
            languageExport: "tree_sitter_cedarschema",
            wasm: new URL(r(220970), r.b),
            highlights: new URL(r(942355), r.b),
        },
        clojure: {
            languageId: "clojure",
            languageExport: "tree_sitter_clojure",
            wasm: new URL(r(963514), r.b),
            highlights: new URL(r(691587), r.b),
        },
        cmake: {
            languageId: "cmake",
            languageExport: "tree_sitter_cmake",
            wasm: new URL(r(69422), r.b),
            highlights: new URL(r(667856), r.b),
            injections: new URL(r(455433), r.b),
        },
        commonlisp: {
            languageId: "commonlisp",
            languageExport: "tree_sitter_commonlisp",
            wasm: new URL(r(900744), r.b),
            highlights: new URL(r(992482), r.b),
        },
        cpp: {
            languageId: "cpp",
            languageExport: "tree_sitter_cpp",
            wasm: new URL(r(237374), r.b),
            highlights: new URL(r(910014), r.b),
            injections: new URL(r(779435), r.b),
        },
        css: {
            languageId: "css",
            languageExport: "tree_sitter_css",
            wasm: new URL(r(961166), r.b),
            highlights: new URL(r(787016), r.b),
        },
        d: {
            languageId: "d",
            languageExport: "tree_sitter_d",
            wasm: new URL(r(421738), r.b),
            highlights: new URL(r(733995), r.b),
        },
        dart: {
            languageId: "dart",
            languageExport: "tree_sitter_dart",
            wasm: new URL(r(540312), r.b),
            highlights: new URL(r(479858), r.b),
        },
        devicetree: {
            languageId: "devicetree",
            languageExport: "tree_sitter_devicetree",
            wasm: new URL(r(802822), r.b),
            highlights: new URL(r(805841), r.b),
        },
        diff: {
            languageId: "diff",
            languageExport: "tree_sitter_diff",
            wasm: new URL(r(713988), r.b),
            highlights: new URL(r(151832), r.b),
        },
        dockerfile: {
            languageId: "dockerfile",
            languageExport: "tree_sitter_dockerfile",
            wasm: new URL(r(447806), r.b),
            highlights: new URL(r(778906), r.b),
        },
        dot: {
            languageId: "dot",
            languageExport: "tree_sitter_dot",
            wasm: new URL(r(100870), r.b),
            highlights: new URL(r(551968), r.b),
            injections: new URL(r(8409), r.b),
        },
        elisp: {
            languageId: "elisp",
            languageExport: "tree_sitter_elisp",
            wasm: new URL(r(73534), r.b),
            highlights: new URL(r(184340), r.b),
        },
        elixir: {
            languageId: "elixir",
            languageExport: "tree_sitter_elixir",
            wasm: new URL(r(61796), r.b),
            highlights: new URL(r(840968), r.b),
            injections: new URL(r(230049), r.b),
        },
        elm: {
            languageId: "elm",
            languageExport: "tree_sitter_elm",
            wasm: new URL(r(259690), r.b),
            highlights: new URL(r(689867), r.b),
            injections: new URL(r(251126), r.b),
            locals: new URL(r(685568), r.b),
        },
        erlang: {
            languageId: "erlang",
            languageExport: "tree_sitter_erlang",
            wasm: new URL(r(88336), r.b),
            highlights: new URL(r(813684), r.b),
        },
        fish: {
            languageId: "fish",
            languageExport: "tree_sitter_fish",
            wasm: new URL(r(685670), r.b),
            highlights: new URL(r(149185), r.b),
        },
        fsharp: {
            languageId: "fsharp",
            languageExport: "tree_sitter_fsharp",
            wasm: new URL(r(538726), r.b),
            highlights: new URL(r(615053), r.b),
            injections: new URL(r(219972), r.b),
            locals: new URL(r(150842), r.b),
        },
        gleam: {
            languageId: "gleam",
            languageExport: "tree_sitter_gleam",
            wasm: new URL(r(117182), r.b),
            highlights: new URL(r(243311), r.b),
            injections: new URL(r(910146), r.b),
            locals: new URL(r(906332), r.b),
        },
        glsl: {
            languageId: "glsl",
            languageExport: "tree_sitter_glsl",
            wasm: new URL(r(369654), r.b),
            highlights: new URL(r(318783), r.b),
        },
        go: {
            languageId: "go",
            languageExport: "tree_sitter_go",
            wasm: new URL(r(126430), r.b),
            highlights: new URL(r(76653), r.b),
        },
        graphql: {
            languageId: "graphql",
            languageExport: "tree_sitter_graphql",
            wasm: new URL(r(481686), r.b),
            highlights: new URL(r(481634), r.b),
        },
        groovy: {
            languageId: "groovy",
            languageExport: "tree_sitter_groovy",
            wasm: new URL(r(350638), r.b),
            highlights: new URL(r(709949), r.b),
            injections: new URL(r(862260), r.b),
        },
        haskell: {
            languageId: "haskell",
            languageExport: "tree_sitter_haskell",
            wasm: new URL(r(300826), r.b),
            highlights: new URL(r(605099), r.b),
            injections: new URL(r(263510), r.b),
            locals: new URL(r(929312), r.b),
        },
        hcl: {
            languageId: "hcl",
            languageExport: "tree_sitter_hcl",
            wasm: new URL(r(429678), r.b),
            highlights: new URL(r(443032), r.b),
        },
        hlsl: {
            languageId: "hlsl",
            languageExport: "tree_sitter_hlsl",
            wasm: new URL(r(255496), r.b),
            highlights: new URL(r(423536), r.b),
        },
        html: {
            languageId: "html",
            languageExport: "tree_sitter_html",
            wasm: new URL(r(936804), r.b),
            highlights: new URL(r(275482), r.b),
            injections: new URL(r(34831), r.b),
        },
        idris: {
            languageId: "idris",
            languageExport: "tree_sitter_idris",
            wasm: new URL(r(461738), r.b),
            highlights: new URL(r(797830), r.b),
        },
        ini: {
            languageId: "ini",
            languageExport: "tree_sitter_ini",
            wasm: new URL(r(48998), r.b),
            highlights: new URL(r(479105), r.b),
        },
        java: {
            languageId: "java",
            languageExport: "tree_sitter_java",
            wasm: new URL(r(265214), r.b),
            highlights: new URL(r(157875), r.b),
        },
        javascript: {
            languageId: "javascript",
            languageExport: "tree_sitter_javascript",
            wasm: new URL(r(366844), r.b),
            highlights: new URL(r(235968), r.b),
            injections: new URL(r(602681), r.b),
            locals: new URL(r(546647), r.b),
        },
        jinja2: {
            languageId: "jinja2",
            languageExport: "tree_sitter_jinja2",
            wasm: new URL(r(368406), r.b),
            highlights: new URL(r(842197), r.b),
        },
        jq: {
            languageId: "jq",
            languageExport: "tree_sitter_jq",
            wasm: new URL(r(884952), r.b),
            highlights: new URL(r(928390), r.b),
        },
        json: {
            languageId: "json",
            languageExport: "tree_sitter_json",
            wasm: new URL(r(415814), r.b),
            highlights: new URL(r(488721), r.b),
        },
        julia: {
            languageId: "julia",
            languageExport: "tree_sitter_julia",
            wasm: new URL(r(279086), r.b),
            highlights: new URL(r(788958), r.b),
        },
        kotlin: {
            languageId: "kotlin",
            languageExport: "tree_sitter_kotlin",
            wasm: new URL(r(484968), r.b),
            highlights: new URL(r(966670), r.b),
        },
        lean: {
            languageId: "lean",
            languageExport: "tree_sitter_lean",
            wasm: new URL(r(796562), r.b),
            highlights: new URL(r(926103), r.b),
        },
        lua: {
            languageId: "lua",
            languageExport: "tree_sitter_lua",
            wasm: new URL(r(699846), r.b),
            highlights: new URL(r(994225), r.b),
            injections: new URL(r(980704), r.b),
            locals: new URL(r(809606), r.b),
        },
        luau: {
            languageId: "luau",
            languageExport: "tree_sitter_luau",
            wasm: new URL(r(186716), r.b),
            highlights: new URL(r(817206), r.b),
            injections: new URL(r(718915), r.b),
            locals: new URL(r(23677), r.b),
        },
        markdown: {
            languageId: "markdown",
            languageExport: "tree_sitter_markdown",
            wasm: new URL(r(508), r.b),
            highlights: new URL(r(508482), r.b),
            injections: new URL(r(533303), r.b),
        },
        markdown_inline: {
            languageId: "markdown_inline",
            languageExport: "tree_sitter_markdown_inline",
            wasm: new URL(r(714690), r.b),
            highlights: new URL(r(356972), r.b),
            injections: new URL(r(485133), r.b),
        },
        matlab: {
            languageId: "matlab",
            languageExport: "tree_sitter_matlab",
            wasm: new URL(r(654700), r.b),
            highlights: new URL(r(761666), r.b),
        },
        meson: {
            languageId: "meson",
            languageExport: "tree_sitter_meson",
            wasm: new URL(r(234342), r.b),
            highlights: new URL(r(609593), r.b),
        },
        ninja: {
            languageId: "ninja",
            languageExport: "tree_sitter_ninja",
            wasm: new URL(r(178814), r.b),
            highlights: new URL(r(540031), r.b),
        },
        nix: {
            languageId: "nix",
            languageExport: "tree_sitter_nix",
            wasm: new URL(r(661842), r.b),
            highlights: new URL(r(626908), r.b),
            injections: new URL(r(122941), r.b),
            locals: new URL(r(239019), r.b),
        },
        objc: {
            languageId: "objc",
            languageExport: "tree_sitter_objc",
            wasm: new URL(r(955334), r.b),
            highlights: new URL(r(74673), r.b),
            injections: new URL(r(822560), r.b),
            locals: new URL(r(37190), r.b),
        },
        ocaml: {
            languageId: "ocaml",
            languageExport: "tree_sitter_ocaml",
            wasm: new URL(r(901322), r.b),
            highlights: new URL(r(815863), r.b),
            locals: new URL(r(525076), r.b),
        },
        perl: {
            languageId: "perl",
            languageExport: "tree_sitter_perl",
            wasm: new URL(r(109808), r.b),
            highlights: new URL(r(287194), r.b),
            injections: new URL(r(748367), r.b),
        },
        php: {
            languageId: "php",
            languageExport: "tree_sitter_php",
            wasm: new URL(r(756130), r.b),
            highlights: new URL(r(193783), r.b),
            injections: new URL(r(847210), r.b),
        },
        postscript: {
            languageId: "postscript",
            languageExport: "tree_sitter_postscript",
            wasm: new URL(r(804264), r.b),
            highlights: new URL(r(78058), r.b),
        },
        powershell: {
            languageId: "powershell",
            languageExport: "tree_sitter_powershell",
            wasm: new URL(r(390100), r.b),
            highlights: new URL(r(293754), r.b),
        },
        prolog: {
            languageId: "prolog",
            languageExport: "tree_sitter_prolog",
            wasm: new URL(r(722448), r.b),
            highlights: new URL(r(194692), r.b),
        },
        python: {
            languageId: "python",
            languageExport: "tree_sitter_python",
            wasm: new URL(r(232710), r.b),
            highlights: new URL(r(521073), r.b),
        },
        query: {
            languageId: "query",
            languageExport: "tree_sitter_query",
            wasm: new URL(r(41990), r.b),
            highlights: new URL(r(545207), r.b),
            injections: new URL(r(408810), r.b),
        },
        r: {
            languageId: "r",
            languageExport: "tree_sitter_r",
            wasm: new URL(r(840870), r.b),
            highlights: new URL(r(768709), r.b),
            locals: new URL(r(700450), r.b),
        },
        rego: {
            languageId: "rego",
            languageExport: "tree_sitter_rego",
            wasm: new URL(r(765324), r.b),
            highlights: new URL(r(879180), r.b),
            locals: new URL(r(502651), r.b),
        },
        rescript: {
            languageId: "rescript",
            languageExport: "tree_sitter_rescript",
            wasm: new URL(r(367518), r.b),
            highlights: new URL(r(487253), r.b),
            injections: new URL(r(981868), r.b),
            locals: new URL(r(530898), r.b),
        },
        ron: {
            languageId: "ron",
            languageExport: "tree_sitter_ron",
            wasm: new URL(r(387678), r.b),
            highlights: new URL(r(420568), r.b),
        },
        ruby: {
            languageId: "ruby",
            languageExport: "tree_sitter_ruby",
            wasm: new URL(r(408542), r.b),
            highlights: new URL(r(72059), r.b),
        },
        rust: {
            languageId: "rust",
            languageExport: "tree_sitter_rust_orchard",
            wasm: new URL(r(588398), r.b),
            highlights: new URL(r(65341), r.b),
            injections: new URL(r(93620), r.b),
        },
        scala: {
            languageId: "scala",
            languageExport: "tree_sitter_scala",
            wasm: new URL(r(60998), r.b),
            highlights: new URL(r(786889), r.b),
            locals: new URL(r(664014), r.b),
        },
        scheme: {
            languageId: "scheme",
            languageExport: "tree_sitter_scheme",
            wasm: new URL(r(428628), r.b),
            highlights: new URL(r(202464), r.b),
        },
        scss: {
            languageId: "scss",
            languageExport: "tree_sitter_scss",
            wasm: new URL(r(96142), r.b),
            highlights: new URL(r(825295), r.b),
        },
        solidity: {
            languageId: "solidity",
            languageExport: "tree_sitter_solidity",
            wasm: new URL(r(197848), r.b),
            highlights: new URL(r(461270), r.b),
            locals: new URL(r(535133), r.b),
        },
        sparql: {
            languageId: "sparql",
            languageExport: "tree_sitter_sparql",
            wasm: new URL(r(752952), r.b),
            highlights: new URL(r(911254), r.b),
        },
        sql: {
            languageId: "sql",
            languageExport: "tree_sitter_sql",
            wasm: new URL(r(14638), r.b),
            highlights: new URL(r(771487), r.b),
        },
        "ssh-config": {
            languageId: "ssh-config",
            languageExport: "tree_sitter_ssh_config",
            wasm: new URL(r(145344), r.b),
            highlights: new URL(r(862148), r.b),
            injections: new URL(r(435877), r.b),
        },
        starlark: {
            languageId: "starlark",
            languageExport: "tree_sitter_starlark",
            wasm: new URL(r(691318), r.b),
            highlights: new URL(r(89119), r.b),
            injections: new URL(r(298610), r.b),
            locals: new URL(r(614892), r.b),
        },
        styx: {
            languageId: "styx",
            languageExport: "tree_sitter_styx",
            wasm: new URL(r(566662), r.b),
            highlights: new URL(r(887281), r.b),
            injections: new URL(r(635168), r.b),
        },
        svelte: {
            languageId: "svelte",
            languageExport: "tree_sitter_svelte",
            wasm: new URL(r(743692), r.b),
            highlights: new URL(r(235512), r.b),
            injections: new URL(r(461009), r.b),
            locals: new URL(r(784383), r.b),
        },
        swift: {
            languageId: "swift",
            languageExport: "tree_sitter_swift",
            wasm: new URL(r(561546), r.b),
            highlights: new URL(r(579228), r.b),
            injections: new URL(r(681853), r.b),
            locals: new URL(r(436523), r.b),
        },
        textproto: {
            languageId: "textproto",
            languageExport: "tree_sitter_textproto",
            wasm: new URL(r(887302), r.b),
            highlights: new URL(r(23964), r.b),
        },
        thrift: {
            languageId: "thrift",
            languageExport: "tree_sitter_thrift",
            wasm: new URL(r(395032), r.b),
            highlights: new URL(r(611724), r.b),
            injections: new URL(r(638701), r.b),
            locals: new URL(r(499067), r.b),
        },
        tlaplus: {
            languageId: "tlaplus",
            languageExport: "tree_sitter_tlaplus",
            wasm: new URL(r(415682), r.b),
            highlights: new URL(r(163168), r.b),
            locals: new URL(r(810807), r.b),
        },
        toml: {
            languageId: "toml",
            languageExport: "tree_sitter_toml",
            wasm: new URL(r(545058), r.b),
            highlights: new URL(r(251879), r.b),
        },
        tsx: {
            languageId: "tsx",
            languageExport: "tree_sitter_tsx",
            wasm: new URL(r(692966), r.b),
            highlights: new URL(r(370824), r.b),
            locals: new URL(r(944815), r.b),
        },
        typescript: {
            languageId: "typescript",
            languageExport: "tree_sitter_typescript",
            wasm: new URL(r(584844), r.b),
            highlights: new URL(r(11928), r.b),
            locals: new URL(r(93087), r.b),
        },
        typst: {
            languageId: "typst",
            languageExport: "tree_sitter_typst",
            wasm: new URL(r(26886), r.b),
            highlights: new URL(r(388953), r.b),
            injections: new URL(r(433704), r.b),
        },
        verilog: {
            languageId: "verilog",
            languageExport: "tree_sitter_verilog",
            wasm: new URL(r(752102), r.b),
            highlights: new URL(r(815297), r.b),
        },
        vhdl: {
            languageId: "vhdl",
            languageExport: "tree_sitter_vhdl",
            wasm: new URL(r(821446), r.b),
            highlights: new URL(r(444169), r.b),
        },
        vim: {
            languageId: "vim",
            languageExport: "tree_sitter_vim",
            wasm: new URL(r(186238), r.b),
            highlights: new URL(r(31791), r.b),
            injections: new URL(r(295426), r.b),
        },
        vue: {
            languageId: "vue",
            languageExport: "tree_sitter_vue",
            wasm: new URL(r(632798), r.b),
            highlights: new URL(r(116835), r.b),
            injections: new URL(r(754318), r.b),
        },
        wit: {
            languageId: "wit",
            languageExport: "tree_sitter_wit",
            wasm: new URL(r(363214), r.b),
            highlights: new URL(r(274179), r.b),
            injections: new URL(r(945262), r.b),
        },
        x86asm: {
            languageId: "x86asm",
            languageExport: "tree_sitter_x86asm",
            wasm: new URL(r(805604), r.b),
            highlights: new URL(r(539726), r.b),
        },
        xml: {
            languageId: "xml",
            languageExport: "tree_sitter_xml",
            wasm: new URL(r(215242), r.b),
            highlights: new URL(r(702186), r.b),
        },
        yaml: {
            languageId: "yaml",
            languageExport: "tree_sitter_yaml",
            wasm: new URL(r(512880), r.b),
            highlights: new URL(r(666648), r.b),
        },
        yuri: {
            languageId: "yuri",
            languageExport: "tree_sitter_yuri",
            wasm: new URL(r(966288), r.b),
            highlights: new URL(r(12200), r.b),
        },
        zig: {
            languageId: "zig",
            languageExport: "tree_sitter_zig",
            wasm: new URL(r(435334), r.b),
            highlights: new URL(r(430865), r.b),
            injections: new URL(r(987776), r.b),
        },
        zsh: {
            languageId: "zsh",
            languageExport: "tree_sitter_zsh",
            wasm: new URL(r(276334), r.b),
            highlights: new URL(r(303614), r.b),
        },
    };
async function d() {
    let e = await (async function () {
            return (await r.e(886132).then(r.bind(r, 126879))).default;
        })(),
        [t, n] = await Promise.all([a(new URL(r(165959), r.b)), a(new URL(r(652425), r.b))]),
        i = await e({ wasmBinary: t }),
        o = await i.loadWebAssemblyModule(n, { loadAsync: !0 });
    return new f(i, o);
}
class f {
    host;
    abi;
    constructor(e, t) {
        ((this.host = e), (this.abi = t));
    }
    async loadGrammar(e) {
        if (!e.languageId)
            throw new n(
                "grammar-registration-failed",
                "loadGrammar: languageId is required (must match the name referenced by injection queries)",
            );
        let [t, r, s, l] = await Promise.all([
                a(e.wasm),
                o(e.highlights),
                void 0 === e.injections ? "" : o(e.injections),
                void 0 === e.locals ? "" : o(e.locals),
            ]),
            u = (function (e, t) {
                if (void 0 !== t) {
                    let r = e[t];
                    if ("function" != typeof r)
                        throw new n(
                            "grammar-language-export-missing",
                            `grammar module has no function export named ${JSON.stringify(t)}`,
                        );
                    return r;
                }
                let r = Object.keys(e).filter((t) => t.startsWith("tree_sitter_") && "function" == typeof e[t]);
                if (0 === r.length)
                    throw new n(
                        "grammar-language-export-missing",
                        "grammar module has no function export starting with tree_sitter_",
                    );
                if (r.length > 1)
                    throw new n(
                        "grammar-language-export-missing",
                        `grammar module has multiple tree_sitter_* exports: ${r.join(", ")}. Pass options.languageExport to disambiguate.`,
                    );
                return e[r[0]];
            })(await this.host.loadWebAssemblyModule(t, { loadAsync: !0 }), e.languageExport)();
        if (!u) throw new n("grammar-registration-failed", "grammar tree_sitter_* export returned null");
        let [c, d] = i(this.host, e.languageId),
            [f, h] = i(this.host, r),
            [m, g] = i(this.host, s),
            [y, v] = i(this.host, l),
            b = 0;
        try {
            b = this.abi.arborium_rt_register_grammar(u, c, d, f, h, m, g, y, v);
        } finally {
            (c && this.host._free(c), f && this.host._free(f), m && this.host._free(m), y && this.host._free(y));
        }
        if (0 === b)
            throw new n(
                "grammar-registration-failed",
                "arborium_rt_register_grammar returned 0 (query compile failure, bad language ptr, or empty name?)",
            );
        return new p(this, b, u, e.languageId);
    }
}
class p {
    runtime;
    id;
    languagePtr;
    languageId;
    #e = !1;
    constructor(e, t, r, n) {
        ((this.runtime = e), (this.id = t), (this.languagePtr = r), (this.languageId = n));
    }
    createSession() {
        this.#t();
        let e = this.runtime.abi.arborium_rt_create_session(this.id);
        if (0 === e) throw new n("session-creation-failed", `arborium_rt_create_session(${this.id}) returned 0`);
        return new h(this, e);
    }
    unregister() {
        this.#e || (this.runtime.abi.arborium_rt_unregister_grammar(this.id), (this.#e = !0));
    }
    #t() {
        if (this.#e) throw new n("grammar-registration-failed", `grammar ${this.id} has been unregistered`);
    }
}
class h {
    grammar;
    id;
    #r = !1;
    constructor(e, t) {
        ((this.grammar = e), (this.id = t));
    }
    setText(e) {
        this.#t();
        let [t, r] = i(this.grammar.runtime.host, e);
        try {
            this.grammar.runtime.abi.arborium_rt_set_text(this.id, t, r);
        } finally {
            t && this.grammar.runtime.host._free(t);
        }
    }
    parse() {
        return (
            this.#t(),
            this.#n(
                "parse-failed",
                (e, t) => this.grammar.runtime.abi.arborium_rt_parse_utf16(this.id, e, t),
                (e) => (0 === e.length ? { spans: [], injections: [], fuel_used: 0, out_of_fuel: !1 } : JSON.parse(e)),
            )
        );
    }
    highlightToSpans(e = {}) {
        this.#t();
        let t = e.maxInjectionDepth ?? 3,
            r = this.#n(
                "highlight-failed",
                (e, r) => this.grammar.runtime.abi.arborium_rt_highlight_to_spans_utf16(this.id, t, e, r),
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
            spans: r.spans,
            missingInjections: r.missing_injections,
            outOfFuelLanguages: r.out_of_fuel_languages,
            fuelUsed: r.fuel_used,
            parseFuelUsed: r.parse_fuel_used,
        };
    }
    highlightToHtml(e = {}) {
        this.#t();
        let t = e.maxInjectionDepth ?? 3,
            r = e.format ?? { kind: "custom-elements" },
            { host: n } = this.grammar.runtime,
            { code: a, prefix: o } = (function (e) {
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
            })(r),
            [s, l] = i(n, o);
        try {
            let e = this.#n(
                "highlight-failed",
                (e, r) => this.grammar.runtime.abi.arborium_rt_highlight_to_html(this.id, t, a, s, l, e, r),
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
            s && n._free(s);
        }
    }
    cancel() {
        (this.#t(), this.grammar.runtime.abi.arborium_rt_cancel(this.id));
    }
    free() {
        this.#r || (this.grammar.runtime.abi.arborium_rt_free_session(this.id), (this.#r = !0));
    }
    #t() {
        if (this.#r) throw new n("session-creation-failed", `session ${this.id} has been freed`);
    }
    #n(e, t, r) {
        let { host: i, abi: a } = this.grammar.runtime,
            o = i._malloc(4),
            s = i._malloc(4);
        try {
            let l = t(o, s);
            if (0 !== l) throw new n(e, `arborium_rt call returned status ${l}`);
            let c = i.getValue(o, "i32"),
                d = i.getValue(s, "i32");
            if (0 === d) return r("");
            try {
                return r(0 === d ? "" : u.decode(i.HEAPU8.subarray(c, c + d)));
            } finally {
                a.arborium_rt_free(c, d);
            }
        } finally {
            (i._free(o), i._free(s));
        }
    }
}
