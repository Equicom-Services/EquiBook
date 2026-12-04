from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    DATABASE_URL: str
    SECRET_KEY: str
    ACCESS_TOKEN_EXPIRE_MINUTES: int

    # Days a password stays valid before the admin is forced to
    # set a new one on their next login.
    PASSWORD_EXPIRY_DAYS: int = 30

    BACKEND_HOST: str
    BACKEND_PORT: int

    FRONTEND_URL: str

    # Extra browser origins the API accepts, comma-separated, e.g. the
    # public hostname the other sites use. FRONTEND_URL is always allowed.
    CORS_ORIGINS: str = ""

    SMTP_HOST: str
    SMTP_PORT: int
    SMTP_FROM_EMAIL: str

    # ------------------------------------------------------------------
    # EXTERNAL EMPLOYEE DIRECTORY (read-only, another host)
    #
    # Powers the name/email autocomplete in the booking forms. Optional:
    # leave EMPLOYEE_DIRECTORY_URL empty and the autocomplete simply
    # returns no suggestions.
    # ------------------------------------------------------------------

    EMPLOYEE_DIRECTORY_URL: str = ""
    EMPLOYEE_DIRECTORY_TABLE: str = "employees"
    EMPLOYEE_DIRECTORY_NAME_COLUMN: str = "employee_name"
    EMPLOYEE_DIRECTORY_EMAIL_COLUMN: str = "email"

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
    )

    @property
    def cors_origins(self) -> list[str]:
        extra = [o.strip().rstrip("/") for o in self.CORS_ORIGINS.split(",")]
        origins = [self.FRONTEND_URL.rstrip("/"), *extra]
        return list(dict.fromkeys(o for o in origins if o))


settings = Settings()