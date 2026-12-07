// Copyright 2024 Tether Operations Limited
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.
'use strict'

import { NotImplementedError } from './errors.js'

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
  async authorizePayment (request) {
    throw new NotImplementedError('authorizePayment(request)')
  }
}

/**
 * @abstract
 * @implements {IX402Protocol}
 */
export default class X402Protocol {
  /**
   * Creates a new x402 protocol.
   *
   * @param {IWalletAccount} account - The wallet account that signs the authorizations.
   * @param {X402ProtocolConfig} [config] - The x402 protocol configuration.
   */
  constructor (account, config = {}) {
    /**
     * The wallet account that signs the authorizations.
     *
     * @protected
     * @type {IWalletAccount}
     */
    this._account = account

    /**
     * The x402 protocol configuration.
     *
     * @protected
     * @type {X402ProtocolConfig}
     */
    this._config = config
  }

  /**
   * Checks a payment intent, reserves its budget and signs its authorization once.
   *
   * @abstract
   * @param {X402AuthorizeRequest} request - The payment to authorize.
   * @returns {Promise<X402AuthorizeResult>} The outcome: signed, already attempted or rejected.
   */
  async authorizePayment (request) {
    throw new NotImplementedError('authorizePayment(request)')
  }
}
