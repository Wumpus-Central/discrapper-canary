var s = r(626584),
    n = r(952604);
let a = new s.A("Cap requests"),
    l = new Set();
function i(e) {
    return null != (0, n.Rf)(e) || (l.has(e) || (l.add(e), a.verbose("Request template unavailable", e)), !1);
}
r.d(
    t,
    {},
    {
        UR: i,
        qe: function (e) {
            if (e.length > 16e3) return;
            let t = /\n\*\*Input\*\*\n```json\n([^]*?)\n```/.exec(e)?.[1];
            if (null != t)
                try {
                    return JSON.parse(t);
                } catch {
                    return;
                }
        },
        yz: function (e, t, r, s) {
            if (!i(e)) throw Error("Cap request template unavailable.");
            let a = (0, n.l3)(),
                l = (0, n.Rf)(e);
            if (r !== a.botUserId) throw Error("Cap request bot identity does not match the configuration.");
            let u = "";
            if (void 0 !== s) {
                let e = JSON.stringify(s).replace(/`/g, "\\u0060");
                u = `**Input**
\`\`\`json
${e}
\`\`\``;
            }
            let d = {
                botId: a.botUserId,
                version: "v1",
                nonce: t,
                requestId: e,
                prompt: l.prompt,
                input: u,
                output: l.output,
            };
            return a.capRequestEnvelope.replace(/\{([a-zA-Z][a-zA-Z0-9]*)\}/g, (e, t) => d[t]);
        },
    },
);
