export const getAllExecs = (text: string, regex: RegExp): RegExpExecArray[] => {
    let re = new RegExp(regex),
        str = text,
        match: RegExpExecArray | null = null;
    const execs: Record<string, RegExpExecArray> = {}
    while (match = re.exec(str)) {
        if (match) {
            for (let i = 0; i < match.length; i++) {
                execs[match[i].toLowerCase()] = match
            }
        }
    }

    return Object.values(execs)
}
