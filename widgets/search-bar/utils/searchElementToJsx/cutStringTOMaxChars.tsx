export const cutStringTOMaxChars = (exec: RegExpExecArray, maxChars: number = 150) => {
    const { index, input } = exec
    const beforeAndAfter = Math.ceil(maxChars / 2)
    const startAt = Math.max(index - beforeAndAfter, 0)
    const endAt = Math.min(index + beforeAndAfter, input.length)
    

    return input.slice(startAt, endAt)
} 