r.d(
    t,
    {},
    {
        x: function (e, t, r) {
            let n, i;
            for (let a of e.fields) {
                let e = a.localName;
                if (a.oneof) {
                    let o = r[a.oneof];
                    if ((null == o ? void 0 : o.oneofKind) == void 0) continue;
                    if (((n = o[e]), ((i = t[a.oneof]).oneofKind = o.oneofKind), void 0 == n)) {
                        delete i[e];
                        continue;
                    }
                } else if (((n = r[e]), (i = t), void 0 == n)) continue;
                switch ((a.repeat && (i[e].length = n.length), a.kind)) {
                    case "scalar":
                    case "enum":
                        if (a.repeat) for (let t = 0; t < n.length; t++) i[e][t] = n[t];
                        else i[e] = n;
                        break;
                    case "message":
                        let o = a.T();
                        if (a.repeat) for (let t = 0; t < n.length; t++) i[e][t] = o.create(n[t]);
                        else void 0 === i[e] ? (i[e] = o.create(n)) : o.mergePartial(i[e], n);
                        break;
                    case "map":
                        switch (a.V.kind) {
                            case "scalar":
                            case "enum":
                                Object.assign(i[e], n);
                                break;
                            case "message":
                                let s = a.V.T();
                                for (let t of Object.keys(n)) i[e][t] = s.create(n[t]);
                        }
                }
            }
        },
    },
);
