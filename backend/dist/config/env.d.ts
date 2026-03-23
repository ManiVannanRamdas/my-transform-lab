/**
 * Application environment configuration.
 * All required environment variables are validated on startup.
 */
export interface EnvConfig {
    DATABASE_URL: string;
    PORT: number;
    JWT_SECRET: string;
    CORS_ORIGINS: string[];
    NODE_ENV: string;
}
export declare const env: EnvConfig;
export default env;
//# sourceMappingURL=env.d.ts.map