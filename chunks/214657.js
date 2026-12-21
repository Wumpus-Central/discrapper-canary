(n.d(t, {
    $n: () => A,
    MQ: () => m,
    sx: () => "call",
    km: () => S,
    mU: () => g,
    Bi: () => p,
    XU: () => T,
    I8: () => I,
    IZ: () => c,
    a9: () => N,
    IV: () => h,
}),
    n(321073));
var i,
    r,
    a,
    s,
    l,
    o,
    d,
    c = (((i = {}).SPAN = "s"), (i.MARK = "m"), (i.INFO = "i"), i);
let u = /^[a-z][a-z0-9_]*$/,
    _ = /^[A-Za-z0-9._:-]+$/,
    E = /^-?\d+(?:\.\d+)?$/,
    f = new Set(Object.values(c)),
    A = "api.total";
function h(e) {
    return (function (e, t, n) {
        if ("api" === e && "" === n) return { kind: "typed", name: A, dur: t, type: "s", start: null, fields: {} };
        let i = (function (e) {
            let [t, ...n] = e.split(";");
            if (!t.startsWith("@") || !f.has(t.slice(1))) return null;
            let i = t.slice(1),
                r = {},
                a = null;
            for (let e of n) {
                let t = e.indexOf("="),
                    n = -1 === t ? e : e.slice(0, t),
                    s = -1 === t ? "" : e.slice(t + 1);
                if (u.test(n) && _.test(s)) {
                    if ("start" === n) {
                        "i" !== i && null == a && E.test(s) && (a = Number(s));
                        continue;
                    }
                    n in r || (r[n] = s);
                }
            }
            return { type: i, start: a, fields: r };
        })(n);
        return null == i ? { kind: "text", name: e, dur: t, desc: n } : { kind: "typed", name: e, dur: t, ...i };
    })(e.name, e.duration, e.description);
}
var I =
        (((r = {}).START = "router.start"),
        (r.TOTAL = "router.total"),
        (r.AUTH_TRACE_GRANT = "router.auth.trace_grant"),
        (r.AUTH_COOKIE_TOKEN = "router.auth.cookie_token"),
        (r.AUTH_HEADER_TOKEN = "router.auth.header_token"),
        (r.AUTH_TICKET = "router.auth.ticket"),
        (r.AUTH_SIGNING_KEY = "router.auth.signing_key"),
        (r.AUTH_PREWARM_SIGNING_KEY = "router.auth.prewarm_signing_key"),
        (r.AUTH_PREWARM_SIGNING_KEY_RESULT = "router.auth.prewarm_signing_key_result"),
        (r.CSP_CONFIG = "router.csp.config"),
        (r.CSP_BUILD = "router.csp.build"),
        (r.UPSTREAM_LOOKUP = "router.upstream.lookup"),
        (r.UPSTREAM_URL_MAPPING = "router.upstream.url_mapping"),
        (r.UPSTREAM_READ_BODY = "router.upstream.read_body"),
        (r.UPSTREAM_RESERVED_PATH = "router.upstream.reserved_path"),
        (r.UPSTREAM_TRANSFORM_REQUEST = "router.upstream.transform_request"),
        (r.UPSTREAM_FETCH = "router.upstream.fetch"),
        (r.UPSTREAM_TRANSFORM_RESPONSE = "router.upstream.transform_response"),
        (r.UPSTREAM_PREWARM = "router.upstream.prewarm"),
        r),
    p =
        (((a = {}).START = "conjure.start"),
        (a.TOTAL = "conjure.total"),
        (a.ROUTE_HOP = "conjure.route.hop"),
        (a.ROUTE_DISPATCH = "conjure.route.dispatch"),
        (a.ROUTE_STATE = "conjure.route.state"),
        (a.ROUTE_VANITY = "conjure.route.vanity"),
        (a.ROUTE_PROJECT = "conjure.route.project"),
        (a.ROUTE_LABEL = "conjure.route.label"),
        (a.FRAME_SESSION = "conjure.frame.session"),
        (a.FRAME_PROXY_TOKEN = "conjure.frame.proxy_token"),
        (a.FRAME_VIEW = "conjure.frame.view"),
        (a.FRAME_MINT_TOKEN = "conjure.frame.mint_token"),
        (a.FRAME_PUBLIC_GUARD = "conjure.frame.public_guard"),
        (a.FRAME_PREVIEW_INSTRUMENT = "conjure.frame.preview_instrument"),
        (a.FRAME_REALTIME_UPGRADE = "conjure.frame.realtime_upgrade"),
        (a.APP_REQUEST = "conjure.app.request"),
        (a.APP_REFETCH = "conjure.app.refetch"),
        (a.APP_STATE = "conjure.app.state"),
        (a.APP_LIVE = "conjure.app.live"),
        (a.APP_READ_CODE = "conjure.app.read_code"),
        (a.APP_READ_TREE = "conjure.app.read_tree"),
        (a.APP_CODE_SIZE = "conjure.app.code_size"),
        (a.APP_BINDINGS = "conjure.app.bindings"),
        (a.APP_LOAD = "conjure.app.load"),
        (a.APP_FETCH = "conjure.app.fetch"),
        (a.APP_FIRST_ASSET = "conjure.app.first_asset"),
        (a.ASSET_FETCH = "conjure.asset.fetch"),
        (a.ASSET_CACHE = "conjure.asset.cache"),
        (a.ASSET_SOURCE = "conjure.asset.source"),
        (a.BUILD = "conjure.build"),
        (a.PREWARM_STATE = "conjure.prewarm.state"),
        (a.PREWARM_PING = "conjure.prewarm.ping"),
        (a.PREWARM_RESULT = "conjure.prewarm.result"),
        (a.RPC_START = "conjure.rpc.start"),
        (a.RPC_TOTAL = "conjure.rpc.total"),
        (a.FORK_SOURCE_STATE = "conjure.fork.source_state"),
        (a.FORK_ACCEPT = "conjure.fork.accept"),
        (a.LIVE_UNAVAILABLE = "conjure.live.unavailable"),
        (a.LIVE_DEV_ERROR = "conjure.live.dev_error"),
        a),
    m = (((s = {}).START = "app.start"), (s.TOTAL = "app.total"), s),
    g =
        (((l = {}).KV_PROJECT_CACHE_GET = "cf.kv.project_cache.get"),
        (l.KV_PROJECT_CACHE_PUT = "cf.kv.project_cache.put"),
        (l.KV_PROJECT_CACHE_DELETE = "cf.kv.project_cache.delete"),
        (l.KV_PROJECT_CACHE_LIST = "cf.kv.project_cache.list"),
        (l.KV_PROJECT_SECRETS_GET = "cf.kv.project_secrets.get"),
        (l.R2_ARTIFACTS_GET = "cf.r2.artifacts.get"),
        (l.R2_ARTIFACTS_PUT = "cf.r2.artifacts.put"),
        (l.R2_ARTIFACTS_DELETE = "cf.r2.artifacts.delete"),
        (l.R2_ARTIFACTS_LIST = "cf.r2.artifacts.list"),
        (l.DURABLE_OBJECT_PROJECT_DATABASE_QUERY = "cf.durable_object.project_database.query"),
        (l.DURABLE_OBJECT_PROJECT_DATABASE_EXEC = "cf.durable_object.project_database.exec"),
        (l.CACHE_PROJECT_STATE_MATCH = "cf.cache.project_state.match"),
        (l.CACHE_SNAPSHOT_BLOBS_MATCH = "cf.cache.snapshot_blobs.match"),
        (l.CACHE_SNAPSHOT_FILES_MATCH = "cf.cache.snapshot_files.match"),
        (l.CACHE_VERIFY_KEYS_MATCH = "cf.cache.verify_keys.match"),
        l),
    T = (((o = {}).USERS_GET = "discord_api.users.get"), o),
    S = (((d = {}).MEMORY = "memory"), (d.COLO = "colo"), (d.SOURCE = "source"), d);
function N(e) {
    let t = new Map();
    return e.map((e) => {
        let n = (t.get(e) ?? 0) + 1;
        return (t.set(e, n), 1 === n ? e : `${e} #${n}`);
    });
}
