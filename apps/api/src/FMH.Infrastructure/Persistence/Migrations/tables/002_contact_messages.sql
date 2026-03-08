-- =====================================================================
-- Fr. McLaughlin Hospital — ContactMessages Table
-- Stores messages submitted through the hospital's Contact Us form.
-- Includes all indexes and optimizations within this script.
-- Idempotent — safe to re-run.
-- =====================================================================

IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_NAME = 'ContactMessages')
BEGIN
    CREATE TABLE ContactMessages (
        Id              UNIQUEIDENTIFIER NOT NULL PRIMARY KEY DEFAULT NEWSEQUENTIALID(),
        FirstName       NVARCHAR(100)    NOT NULL,
        LastName        NVARCHAR(100)    NOT NULL,
        Email           NVARCHAR(256)    NOT NULL,
        Phone           NVARCHAR(20)     NULL,
        Subject         NVARCHAR(200)    NOT NULL,
        Body            NVARCHAR(4000)   NOT NULL,
        Status          INT              NOT NULL DEFAULT 0,  -- 0=New, 1=Acknowledged, 2=Resolved, 3=Archived
        ResolvedBy      NVARCHAR(450)    NULL,
        ResolvedAt      DATETIME2        NULL,
        ResolutionNotes NVARCHAR(2000)   NULL,
        -- Audit columns
        CreatedAt       DATETIME2        NOT NULL DEFAULT GETUTCDATE(),
        CreatedBy       NVARCHAR(450)    NULL,
        UpdatedAt       DATETIME2        NULL,
        UpdatedBy       NVARCHAR(450)    NULL,
        IsDeleted       BIT              NOT NULL DEFAULT 0,
        DeletedBy       NVARCHAR(450)    NULL
    );

    -- Performance indexes
    CREATE NONCLUSTERED INDEX IX_ContactMessages_Status
        ON ContactMessages (Status) INCLUDE (CreatedAt, Subject, Email);

    CREATE NONCLUSTERED INDEX IX_ContactMessages_CreatedAt
        ON ContactMessages (CreatedAt DESC);

    CREATE NONCLUSTERED INDEX IX_ContactMessages_Email
        ON ContactMessages (Email);
END
GO
