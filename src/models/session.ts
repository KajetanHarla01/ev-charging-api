export interface Session {
    id: number;
    userId: number;
    stationId: number;
    startTime: Date;
    endTime: Date | null;
    cost: number;
}