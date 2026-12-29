class Session {
    userId: string;
    token: string;
    expiresAt: Date;

    constructor({ userId, token, expiresAt }: Session) {
        this.userId = userId;
        this.token = token;
        this.expiresAt = expiresAt;        
    }
}

export { Session }