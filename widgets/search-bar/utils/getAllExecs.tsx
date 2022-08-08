export const getAllExecs = (text: string, regex: RegExp): RegExpExecArray[] => {
    let re = new RegExp(regex),
        str = text,
        returnValue: RegExpExecArray[] = [],
        match: RegExpExecArray | null = null;
    while (match = re.exec(str)) {
        if (match) {
            returnValue.push(match);
        }
    }
    return returnValue
}
