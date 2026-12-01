Object.defineProperty(t, "__esModule", { value: !0 });
let n = r(579782),
    i = r(115835),
    a = r(167385),
    o = `(?:(?:\u{43E}\u{43A}\u{43E}\u{43B}\u{43E}|\u{43F}\u{440}\u{438}\u{43C}\u{435}\u{440}\u{43D}\u{43E})\\s*(?:~\\s*)?)?(${n.TIME_UNITS_PATTERN})${n.REGEX_PARTS.rightBoundary}`;
class s extends a.AbstractParserWithWordBoundaryChecking {
    patternLeftBoundary() {
        return n.REGEX_PARTS.leftBoundary;
    }
    innerPattern(e) {
        return e.option.forwardDate
            ? new RegExp(o, n.REGEX_PARTS.flags)
            : RegExp(
                  `(?:\u{432} \u{442}\u{435}\u{447}\u{435}\u{43D}\u{438}\u{435}|\u{432} \u{442}\u{435}\u{447}\u{435}\u{43D}\u{438}\u{438})\\s*${o}`,
                  n.REGEX_PARTS.flags,
              );
    }
    innerExtract(e, t) {
        let r = (0, n.parseDuration)(t[1]);
        return i.ParsingComponents.createRelativeFromReference(e.reference, r);
    }
}
t.default = s;
