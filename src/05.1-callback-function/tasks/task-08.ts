/**
 * A company has a simple data-processing engine used to analyze transaction records.
 */
interface Transaction {
    id: string;
    customer: string;
    amount: number;
    status: string;
}
const transactions = [
    {
        id: "TRX001",
        customer: "Alya",
        amount: 850000,
        status: "paid"
    },
    {
        id: "TRX002",
        customer: "Budi",
        amount: 1250000,
        status: "pending"
    },
    {
        id: "TRX003",
        customer: "Citra",
        amount: 450000,
        status: "paid"
    },
    {
        id: "TRX004",
        customer: "Dimas",
        amount: 2100000,
        status: "paid"
    },
    {
        id: "TRX005",
        customer: "Eka",
        amount: 780000,
        status: "cancelled"
    }
];

/** TASKS:
 * - Extract customer's name only in array
 * - Determine Transaction Category with rules below:
 *   - ≥ Rp2,000,000 → HIGH VALUE
 *   - ≥ Rp1,000,000 → MEDIUM VALUE
 *   - < Rp1,000,000 → LOW VALUE
 * - Calculate platform fee:
 *   - Paid transactions → 2%
 *   - Pending transactions → 1%
 *   - Cancelled transactions → 0%
 */

function processTransactions<T>(
    data: Transaction[],
    callback: (transaction: Transaction) => T
): T[] {
    const results: T[] = [];

    for (let i = 0; i < data.length; i++) {
        results.push(callback(data[i]));
    }

    return results;
}

function getCustomerName(transaction: Transaction): string {
    return transaction.customer;
}

function getCategory(transaction: Transaction): { id: string; category: string } {
    let category: string;

    if (transaction.amount >= 2000000) {
        category = "HIGH VALUE";
    } else if (transaction.amount >= 1000000) {
        category = "MEDIUM VALUE";
    } else {
        category = "LOW VALUE";
    }

    return { id: transaction.id, category: category };
}

function getPlatformFee(transaction: Transaction): { id: string; status: string; fee: number } {
    let rate = 0;

    if (transaction.status === "paid") {
        rate = 0.02;
    } else if (transaction.status === "pending") {
        rate = 0.01;
    } else if (transaction.status === "cancelled") {
        rate = 0;
    }

    return {
        id: transaction.id,
        status: transaction.status,
        fee: transaction.amount * rate
    };
}

const customerNames = processTransactions(transactions, getCustomerName);
const categories = processTransactions(transactions, getCategory);
const platformFees = processTransactions(transactions, getPlatformFee);

console.log("Customer Names:", customerNames);
console.log("Transaction Categories:", categories);
console.log("Platform Fees:", platformFees);