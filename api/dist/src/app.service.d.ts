import { PrismaService } from 'prisma/prisma.service';
import { SearchDto } from './app.dto';
import { CallbackDataInput } from './callback/dto/callback-data-input.dto';
import { CallbackDataOutput } from './callback/dto/callback-data-output.dto';
export declare class AppService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    getHello(): string;
    private allowedModels;
    search(searchDto: SearchDto): Promise<any>;
    private buildWhereClause;
    private buildIncludeClause;
    getLastUpdated(table: string): Promise<{
        table: string;
        updatedAt: number;
    }>;
    getDatabaseInfo(): Promise<{
        success: boolean;
        database: {
            type: string;
            name: any;
            host: string;
            port: string;
            username: string;
            version: any;
            current_user: any;
            server_address: any;
            server_port: any;
            ssl_mode: string;
            schema: string;
            connection_url: string;
        };
        timestamp: string;
        error?: undefined;
    } | {
        success: boolean;
        error: any;
        timestamp: string;
        database?: undefined;
    }>;
    private readonly appId;
    processCallback(param: CallbackDataInput): Promise<CallbackDataOutput>;
    private doCallBackData;
    private saveCallBack;
    private deleteCallBack;
    private generateSHA256HMAC;
    getPrintCompanyProfiles(): Promise<{
        company1: any;
        company2: any;
    }>;
    updatePrintCompanyProfiles(data: any): Promise<{
        company1: any;
        company2: any;
    }>;
    getDefaultPrintCompanyProfiles(): {
        company1: {
            labelHtx: string;
            labelOffice: string;
            labelKho1: string;
            labelKho2: string;
            documentTitle: string;
            documentSubtitle: string;
            documentContentLabel: string;
            documentContent: string;
            signer1Title: string;
            signer1Note: string;
            signer2Title: string;
            signer2Note: string;
            signer3Title: string;
            signer3Note: string;
            code: string;
            companyName: string;
            subName: string;
            addressHtx: string;
            addressOffice: string;
            addressKho1: string;
            addressKho2: string;
            hotline: string;
            website: string;
            logoUrl: string;
            qrUrl: string;
        };
        company2: {
            labelHtx: string;
            labelOffice: string;
            labelKho1: string;
            labelKho2: string;
            documentTitle: string;
            documentSubtitle: string;
            documentContentLabel: string;
            documentContent: string;
            signer1Title: string;
            signer1Note: string;
            signer2Title: string;
            signer2Note: string;
            signer3Title: string;
            signer3Note: string;
            code: string;
            companyName: string;
            subName: string;
            addressHtx: string;
            addressOffice: string;
            addressKho1: string;
            addressKho2: string;
            hotline: string;
            website: string;
            logoUrl: string;
            qrUrl: string;
        };
    };
}
