var a = n(477900);
function s(e, r) {
    if (null == e) throw Error(`Attempted to render "${r}" but no renderer was provided`);
}
function t({ node: e, renderers: r, ...n }) {
    let c = r[e.type];
    if ((s(c, e.type), Array.isArray(e.value)))
        return (0, a.jsx)(c, { node: e, ...n, children: (0, a.jsx)(i, { nodes: e.value, renderers: r }) });
    switch (e.type) {
        case "mention":
        case "timestamp":
        case "emoji":
        case "code_block":
            return (0, a.jsx)(c, { node: e, ...e.value, ...n });
        case "link": {
            let { text: s, url: t } = e.value;
            return (0, a.jsx)(c, {
                node: e,
                ...e.value,
                ...n,
                children: s ? (0, a.jsx)(i, { nodes: s, renderers: r }) : t,
            });
        }
        case "text":
        case "code":
            return (0, a.jsx)(c, { node: e, ...n, children: e.value });
        case "heading":
            return (0, a.jsx)(c, {
                node: e,
                level: e.value.level,
                ...n,
                children: (0, a.jsx)(i, { nodes: e.value.content, renderers: r }),
            });
        case "spoiler":
            return (0, a.jsx)(c, {
                node: e,
                id: e.value.id,
                ...n,
                children: (0, a.jsx)(i, { nodes: e.value.content, renderers: r }),
            });
        case "list": {
            let t = r.listItem;
            return (
                s(t, "listItem"),
                (0, a.jsx)(c, {
                    node: e,
                    ...e.value,
                    ...n,
                    children: e.value.items.map((n, s) =>
                        (0, a.jsx)(
                            t,
                            {
                                node: n,
                                siblings: e.value.items,
                                index: s,
                                children: (0, a.jsx)(i, { nodes: n.content, renderers: r }),
                            },
                            s,
                        ),
                    ),
                })
            );
        }
        case "empty":
            return (0, a.jsx)(c, { ...n });
        case "subtext":
            return (0, a.jsx)(c, { node: e, ...n, children: (0, a.jsx)(i, { nodes: e.value.content, renderers: r }) });
        default:
            throw TypeError(`Unknown node type "${e.type}"`);
    }
}
function i({ nodes: e, renderers: r }) {
    return (0, a.jsx)(a.Fragment, {
        children: e.map((n, s) => (0, a.jsx)(t, { node: n, renderers: r, siblings: e, index: s }, s)),
    });
}
n.d(r, {}, { $: i });
