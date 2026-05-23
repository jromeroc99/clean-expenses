export class Color {
    value: string

    constructor(value: string) {
        this.validateColor(value)
        this.value = value
    }

    private validateColor(color: string): void {
        const hexColorRegex = /^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/
        if (!hexColorRegex.test(color)) {
            throw new Error("Invalid color format. Expected a hex color code like #RRGGBB or #RGB.")
        }
    }
}