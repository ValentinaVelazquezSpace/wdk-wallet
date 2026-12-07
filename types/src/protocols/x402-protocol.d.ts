/** @typedef {import('../wallet-account.js').IWalletAccount} IWalletAccount */
/** @typedef {Record<string, unknown>} X402ProtocolConfig */
/**
 * What the buyer wants to pay. Plain data only, so a policy can read it.
 *
 * @typedef {Object} X402PaymentIntent
 * @property {string} paymentId - The app's id for this purchase.
 * @property {'GET'} method - The HTTP method of the purchase.
 * @property {string} origin - The origin of the effective first request, never the one the offer declares.
 * @property {string} path - The path of the effective first request.
 * @property {2} x402Version - The x402 version.
 * @property {'exact'} scheme - The x402 scheme.
 * @property {string} network - The CAIP-2 network id (e.g., "eip155:84532").
 * @property {string} asset - The token contract address.
 * @property {string} assetId - The logical asset (e.g., "USDC").
 * @property {string} payer - The paying account's address.
 * @property {string} payTo - The recipient's address.
 * @property {bigint} amount - The amount to pay (in base unit).
 * @property {number} validAfter - Start of the authorization's validity (Unix seconds).
 * @property {number} validBefore - End of the authorization's validity (Unix seconds).
 * @property {string} nonce - The authorization's nonce (0x-prefixed, 32 bytes).
 */
/**
 * @typedef {Object} X402TypedData
 * @property {Record<string, unknown>} domain - The EIP-712 domain.
 * @property {Record<string, Array<{ name: string, type: string }>>} types - The EIP-712 types.
 * @property {string} primaryType - The EIP-712 primary type.
 * @property {Record<string, unknown>} message - The EIP-712 message.
 */
/**
 * @typedef {Object} X402AuthorizeRequest
 * @property {X402PaymentIntent} intent - The payment to authorize.
 * @property {string} fingerprint - A stable hash of the method and the normalized URL.
 * @property {X402TypedData} typedData - The EIP-712 payload built for the intent.
 * @property {bigint} observedBalance - The token balance read from the chain before authorizing (in base unit).
 */
/**
 * A known denial is returned as `rejected`. Infrastructure failures are thrown.
 *
 * @typedef {{ status: 'signed', signature: string, entry: Record<string, unknown> }
 *   | { status: 'existing', entry: Record<string, unknown> }
 *   | { status: 'rejected', error: Error }} X402AuthorizeResult
 */
/** @interface */
export class IX402Protocol {
    /**
     * Checks a payment intent, reserves its budget and signs its authorization once.
     *
     * @param {X402AuthorizeRequest} request - The payment to authorize.
     * @returns {Promise<X402AuthorizeResult>} The outcome: signed, already attempted or rejected.
     */
    authorizePayment(request: X402AuthorizeRequest): Promise<X402AuthorizeResult>;
}
/**
 * @abstract
 * @implements {IX402Protocol}
 */
export default class X402Protocol implements IX402Protocol {
    /**
     * Creates a new x402 protocol.
     *
     * @param {IWalletAccount} account - The wallet account that signs the authorizations.
     * @param {X402ProtocolConfig} [config] - The x402 protocol configuration.
     */
    constructor(account: IWalletAccount, config?: X402ProtocolConfig);
    /**
     * The wallet account that signs the authorizations.
     *
     * @protected
     * @type {IWalletAccount}
     */
    protected _account: IWalletAccount;
    /**
     * The x402 protocol configuration.
     *
     * @protected
     * @type {X402ProtocolConfig}
     */
    protected _config: X402ProtocolConfig;
    /**
     * Checks a payment intent, reserves its budget and signs its authorization once.
     *
     * @abstract
     * @param {X402AuthorizeRequest} request - The payment to authorize.
     * @returns {Promise<X402AuthorizeResult>} The outcome: signed, already attempted or rejected.
     */
    authorizePayment(request: X402AuthorizeRequest): Promise<X402AuthorizeResult>;
}
export type IWalletAccount = import("../wallet-account.js").IWalletAccount;
export type X402ProtocolConfig = Record<string, unknown>;
/**
 * What the buyer wants to pay. Plain data only, so a policy can read it.
 */
export type X402PaymentIntent = {
    /**
     * - The app's id for this purchase.
     */
    paymentId: string;
    /**
     * - The HTTP method of the purchase.
     */
    method: "GET";
    /**
     * - The origin of the effective first request, never the one the offer declares.
     */
    origin: string;
    /**
     * - The path of the effective first request.
     */
    path: string;
    /**
     * - The x402 version.
     */
    x402Version: 2;
    /**
     * - The x402 scheme.
     */
    scheme: "exact";
    /**
     * - The CAIP-2 network id (e.g., "eip155:84532").
     */
    network: string;
    /**
     * - The token contract address.
     */
    asset: string;
    /**
     * - The logical asset (e.g., "USDC").
     */
    assetId: string;
    /**
     * - The paying account's address.
     */
    payer: string;
    /**
     * - The recipient's address.
     */
    payTo: string;
    /**
     * - The amount to pay (in base unit).
     */
    amount: bigint;
    /**
     * - Start of the authorization's validity (Unix seconds).
     */
    validAfter: number;
    /**
     * - End of the authorization's validity (Unix seconds).
     */
    validBefore: number;
    /**
     * - The authorization's nonce (0x-prefixed, 32 bytes).
     */
    nonce: string;
};
export type X402TypedData = {
    /**
     * - The EIP-712 domain.
     */
    domain: Record<string, unknown>;
    /**
     * - The EIP-712 types.
     */
    types: Record<string, Array<{
        name: string;
        type: string;
    }>>;
    /**
     * - The EIP-712 primary type.
     */
    primaryType: string;
    /**
     * - The EIP-712 message.
     */
    message: Record<string, unknown>;
};
export type X402AuthorizeRequest = {
    /**
     * - The payment to authorize.
     */
    intent: X402PaymentIntent;
    /**
     * - A stable hash of the method and the normalized URL.
     */
    fingerprint: string;
    /**
     * - The EIP-712 payload built for the intent.
     */
    typedData: X402TypedData;
    /**
     * - The token balance read from the chain before authorizing (in base unit).
     */
    observedBalance: bigint;
};
/**
 * A known denial is returned as `rejected`. Infrastructure failures are thrown.
 */
export type X402AuthorizeResult = {
    status: "signed";
    signature: string;
    entry: Record<string, unknown>;
} | {
    status: "existing";
    entry: Record<string, unknown>;
} | {
    status: "rejected";
    error: Error;
};
