var n = t(688954);
async function r(e) {
    let l = await (0, n.h)(e, "/agent/linked-apps");
    if (!l.ok) throw Error(`Linked apps request failed: ${l.status}`);
    return await l.json();
}
t.d(
    l,
    {},
    {
        LW: async function (e, l) {
            let { callers: t, live: n, has_preview: a } = await r(e),
                i = t.find((e) => e.project_id === l);
            return {
                live: !0 === n,
                hasPreview: a,
                build: i?.build ?? (!0 === n ? "published" : "auto"),
                purpose: i?.purpose ?? null,
                flow: i?.flow ?? null,
            };
        },
        Ol: async function (e, l) {
            let { build: t, purpose: r, flow: a } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                i = await (0, n.h)(e, "/agent/linked-apps", {
                    method: "PUT",
                    json: { caller_project_id: l, build: t, purpose: r, flow: a },
                });
            if (!i.ok) throw Error(`Linking apps failed: ${i.status}`);
        },
        k_: r,
        n9: async function (e, l) {
            let t = await (0, n.h)(e, "/agent/linked-apps/targets", {
                method: "POST",
                json: { project_ids: l.slice(0, 200) },
            });
            if (!t.ok) throw Error(`Linked app targets request failed: ${t.status}`);
            return await t.json();
        },
        pc: async function (e, l) {
            let t = await (0, n.h)(e, "/agent/linked-apps", { method: "DELETE", json: { caller_project_id: l } });
            if (!t.ok) throw Error(`Unlinking apps failed: ${t.status}`);
        },
    },
);
