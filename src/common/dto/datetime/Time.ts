class Time {
    hour: number;
    minute: number;
    second: number;

    /**
     *
     * @param hour
     * @param minute
     * @param second
     */
    constructor(hour = 0, minute = 0, second = 0){
        this.hour = hour;
        this.minute = minute;
        this.second = second;
    }

    static createFromMinutes(minutes: number) : Time {
        const hour = Math.floor(minutes / 60);
        return new Time(hour,minutes % 60);
    }
}

export default Time;