'use server'

/**
 * Bank transfer payment adapter.
 *
 * Displays verified business payment instructions and allows finance staff to
 * manually reconcile transfers. A bank transfer is NEVER auto-confirmed merely
 * because a customer submits a screenshot — finance staff must verify the
 * incoming funds against the business account before marking a payment complete.
 *
 * Configured via PaymentSettings global (bankTransferInstructions, bankAccountName,
 * bankAccountNumber, bankName, bankBranch, bankSwift) and env:
 *   BANK_DISPLAY_NAME=<business/bank name shown to customers>
 */

export interface BankTransferInstructions {
  bankName: string
  bankBranch?: string
  accountName: string
  accountNumber: string
  swiftCode?: string
  reference: string // booking reference to use as transfer reference
  instructions?: string
  note?: string
}

export interface BankTransferResult {
  success: boolean
  transactionId?: string
  error?: string
  instructions?: BankTransferInstructions
}

/**
 * Return the bank-transfer instructions to display to the customer.
 * Draws from the PaymentSettings global when available.
 */
export async function getBankTransferInstructions(
  bookingReference: string,
): Promise<BankTransferResult> {
  try {
    const { getCachedGlobal } = await import('@/utilities/getGlobals')
    const settings = await getCachedGlobal('payment-settings', 1)()
    const s = settings as {
      bankName?: string
      bankBranch?: string
      bankAccountName?: string
      bankAccountNumber?: string
      bankSwift?: string
      bankTransferInstructions?: any
    }
    return {
      success: true,
      instructions: {
        bankName: s.bankName || 'Not configured',
        bankBranch: s.bankBranch,
        accountName: s.bankAccountName || 'Not configured',
        accountNumber: s.bankAccountNumber || 'Not configured',
        swiftCode: s.bankSwift,
        reference: bookingReference,
        instructions:
          typeof s.bankTransferInstructions === 'string'
            ? s.bankTransferInstructions
            : 'Transfer funds using the booking reference as the payment reference. Your booking will be confirmed once the funds are verified.',
        note: 'Uploaded screenshots are not auto-confirmed — finance verifies funds manually.',
      },
    }
  } catch (err: unknown) {
    return {
      success: false,
      error: err instanceof Error ? err.message : 'Unable to load bank instructions',
    }
  }
}

/**
 * Record a bank transfer as pending (awaiting manual reconciliation).
 * Does NOT confirm the booking — finance staff must verify and mark complete.
 */
export async function recordBankTransfer({
  bookingReference,
  amount,
  currency,
  reference,
}: {
  bookingReference: string
  amount: number
  currency: string
  reference?: string
}): Promise<BankTransferResult> {
  // This adapter does not auto-confirm. The booking stays pending until a
  // finance manager reconciles the transfer in the Payload admin.
  return {
    success: true,
    transactionId: reference || `BANK-${bookingReference}`,
    error: undefined,
    instructions: undefined,
  }
}

export { getBankTransferInstructions as getInstructions }
