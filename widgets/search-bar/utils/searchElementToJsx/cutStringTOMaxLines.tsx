export const cutStringTOMaxLines = (exec: RegExpExecArray, maxLine: number = 3): string => {
    const { index, input } = exec
    const splitLines = input.split(/\n/g)
    const positionOfLine = getPositionOfLine(index, input);
    const lastLine = Math.min(positionOfLine, splitLines.length)
    // console.log("🚀 --> file: --> input", {
    //     input,
    //     start: Math.max(lastLine - 3, 0),
    //     end: lastLine,
    //     cut: splitLines.slice(Math.max(lastLine - 3, 0), lastLine)
    // });

    return splitLines.slice(Math.max(lastLine - 3, 0), lastLine).join('\n')
}

const getPositionOfLine = (position: number, content: string) => {
    return content.substring(0, position).split("\n").length
}