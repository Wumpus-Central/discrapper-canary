let o, r;
(n(323874), n(14289), n(35956), n(321073));
var s = n(143236),
    i = n(435558),
    l = n.n(i),
    c = n(73153),
    a = n(626584),
    d = n(111162),
    u = n(998218),
    h = n(253400),
    A = n(636401),
    E = n(861621),
    g = n(313731),
    p = n(324029),
    C = n(72611),
    _ = n(546983),
    f = n(613057),
    I = n(652215),
    S = n(264572).hp;
try {
    o = h.Ay.requireModule("discord_erlpack");
} catch (e) {
    try {
        o = h.Ay.requireModule("erlpack");
    } catch (e) {}
}
let O = h.Ay.requireModule("discord_rpc").RPCWebSocket,
    L = window.GLOBAL_ENV.MARKETING_ENDPOINT,
    T = new a.A("RPCServer:WSS"),
    k = [];
function w(e) {
    return "function" == typeof e ? e() : e;
}
function y() {
    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
        t =
            e > 0
                ? void 0
                : () => {
                      if (!w(r.listening)) return;
                      let e = r.address().port;
                      (T.info(`Starting on ${e}`), c.h.dispatch({ type: "RPC_SERVER_READY", port: e }));
                  };
    r.listen(I.xEi + (e % I.sJq), "127.0.0.1", t);
}
function P(e, t, n) {
    let o = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 200,
        r = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {},
        s =
            null != w(e.headers).origin
                ? {
                      "Access-Control-Allow-Origin": w(e.headers).origin,
                      "Access-Control-Allow-Credentials": "true",
                      "Access-Control-Allow-Methods": "POST, GET, PUT, PATCH, DELETE",
                      "Access-Control-Allow-Headers": "Content-Type, Authorization",
                  }
                : {};
    ((n = n ? JSON.stringify(n) : ""),
        (o = 200 === o && 0 === n.length ? 204 : o),
        t.setHeader("Content-Length", S.byteLength(n).toString()),
        t.setHeader("Content-Type", "application/json"),
        t.writeHead(o, { ...r, ...s }),
        t.end(n));
}
function m(e, t, n, o) {
    let r = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
    P(e, t, { code: r, message: o }, n);
}
class v extends g.A {
    _socket;
    constructor(e, t, n) {
        if ((super({ type: f.z4.WEBSOCKET }, t, n), -1 === ["etf", "json"].indexOf(n)))
            throw new A.A({ closeCode: I.YI$.INVALID_ENCODING }, `Invalid Encoding: ${n}`);
        if ("etf" === n && null == o)
            throw new A.A({ closeCode: I.YI$.INVALID_ENCODING }, "Erlpack cannot be used on this client");
        this._socket = e;
    }
    send(e) {
        ((d.default.isLoggingOverlayEvents || (e.cmd !== I.e$_.OVERLAY && e.evt !== I.ZE4.OVERLAY)) &&
            T.info(`Socket Emit: ${this.id}`, (0, E.A)(e)),
            null != o && "etf" === this.encoding
                ? this._socket.send(o.pack(e), { binary: !0 })
                : this._socket.send(JSON.stringify(e)));
    }
    close(e, t) {
        this._socket.close(e, t);
    }
}
class N extends g.A {
    _sendCallback;
    _closeCallback;
    constructor(e, t, n, o) {
        if ((super({ type: f.z4.HTTP }, n, o), "json" !== o))
            throw new A.A({ closeCode: I.YI$.INVALID_ENCODING }, `Invalid Encoding: ${o}`);
        ((this._sendCallback = e), (this._closeCallback = t));
    }
    send(e) {
        ((d.default.isLoggingOverlayEvents || e.cmd !== I.e$_.OVERLAY) && T.info(`Socket Emit: ${this.id}`, e),
            this._sendCallback(e));
    }
    close(e, t) {
        this._closeCallback(t, e);
    }
}
class R extends s.EventEmitter {
    constructor() {
        super();
        let e = 0;
        ((r = O.http.createServer()).on("error", (t) => {
            (T.error(`Error: ${t.message}`),
                ("EADDRINUSE" === t.code || t.message.includes("EADDRINUSE")) && setTimeout(() => y(++e), 1e3));
        }),
            r.on("request", this.handleRequest.bind(this)),
            y(e));
        let t = { instanceId: r.instanceId ?? 0, server: r };
        new O.ws.Server(t).on("connection", (e) => this.handleConnection(e));
    }
    getPort() {
        return w(r.listening) ? r.address().port : null;
    }
    handleRequest(e, t) {
        let [n, o] = w(e.url).split("?"),
            r = w(e.method);
        if ("POST" === r && (0, p.xp)(n)) return void (0, p.JX)(e, t);
        if ("POST" === r && (0, C.J9)(n)) return void (0, C.Xw)(e, t);
        if ("/rpc" === n && "OPTIONS" === r) return void P(e, t, { body: "" });
        let s = "POST" === r;
        if ("/rpc" === n && ("GET" === r || s)) {
            let n = new URLSearchParams(o),
                r = s ? w(e.headers)["content-type"].split("/")[1] : "json",
                i = function () {
                    let { protocol: e, host: o } = u.A.toURLSafe(n.get("callback") ?? "") ?? {};
                    (e === location.protocol && o === location.host
                        ? t.setHeader("Location", n.get("callback"))
                        : t.setHeader("Location", L),
                        t.writeHead(301),
                        t.end());
                },
                l = new N(!s ? i : P.bind(null, e, t), !s ? i : m.bind(null, e, t, 400), Number(n.get("v")), r);
            s
                ? (0, _.j7)(l, w(e.headers).origin, n.get("client_id"))
                      .then(() => {
                          let n = "";
                          (e.on("data", (e) => (n += e)),
                              e.on("error", () => m(e, t, 500, "Internal Server Error")),
                              e.on("end", () => this.handleMessage(l, n)));
                      })
                      .catch((e) => {
                          let { code: t, message: n } = e;
                          return l.close(t, n);
                      })
                : ((l.authorization.scopes = new Set([f.kw])),
                  this.handleMessage(l, decodeURIComponent(n.get("payload") ?? "")));
            return;
        }
        m(e, t, 404, "Not Found");
    }
    handleConnection(e) {
        let t,
            n = new URLSearchParams(w(e.upgradeReq).url.split("?")[1]),
            o = w(e.upgradeReq).headers.origin ?? "";
        try {
            t = new v(e, Number(n.get("v")), n.get("encoding") ?? "json");
        } catch (t) {
            e.close(t.code, t.message);
            return;
        }
        (T.info(`Socket Opened: ${t.id}`),
            e.on("error", (e) => T.error(`WS Error: ${e.message}`)),
            e.on("close", (e, n) => {
                (T.info(`Socket Closed: ${t.id}, code ${e}, message ${n}`),
                    t.abortController.abort("DISCONNECTED"),
                    l().remove(k, (e) => e === t),
                    this.emit("disconnect", t));
            }),
            (0, _.j7)(t, o, n.get("client_id"))
                .then(() => {
                    t.abortController.signal.aborted ||
                        (k.push(t), e.on("message", (e) => this.handleMessage(t, e)), this.emit("connect", t));
                })
                .catch((e) => {
                    let { code: n, message: o } = e;
                    t.abortController.signal.aborted || t.close(n, o);
                }));
    }
    handleMessage(e, t) {
        let n;
        try {
            if (null != o && "etf" === e.encoding) n = o.unpack(t);
            else if ("string" == typeof t) n = JSON.parse(t);
            else throw Error();
        } catch (t) {
            e.close(I.YI$.CLOSE_UNSUPPORTED, `Payload not ${e.encoding}`);
            return;
        }
        ((d.default.isLoggingOverlayEvents || n.cmd !== I.e$_.OVERLAY) &&
            T.info(`Socket Message: ${e.id}`, (0, E.A)(n)),
            this.emit("request", e, n));
    }
}
let b = new R();
n.d(t, {}, { default: b });
