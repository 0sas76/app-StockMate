import 'package:cloud_firestore/cloud_firestore.dart';

class CartItem {
  final String productId;
  final String productName;
  final String sku;
  final String? barcode;
  final double unitPrice;
  final double costPrice;
  int quantity;
  final String unit;

  CartItem({
    required this.productId,
    required this.productName,
    required this.sku,
    this.barcode,
    required this.unitPrice,
    required this.costPrice,
    required this.quantity,
    required this.unit,
  });

  double get subtotal => unitPrice * quantity;
  double get profit => (unitPrice - costPrice) * quantity;

  Map<String, dynamic> toMap() {
    return {
      'productId': productId,
      'productName': productName,
      'sku': sku,
      'barcode': barcode,
      'unitPrice': unitPrice,
      'costPrice': costPrice,
      'quantity': quantity,
      'unit': unit,
      'subtotal': subtotal,
      'discountPercent': 0,
      'discountAmount': 0,
      'profitMargin': profit,
    };
  }
}

enum PaymentMethod { cash, card, qris, transfer }

enum PaymentStatus { pending, completed, refunded, cancelled }

class Transaction {
  final String id;
  final String storeId;
  final String transactionNumber;
  final DateTime transactionDate;
  final List<CartItem> items;
  final int itemCount;
  final int totalQuantity;
  final double subtotal;
  final double discountAmount;
  final double taxAmount;
  final double grandTotal;
  final PaymentMethod paymentMethod;
  final PaymentStatus paymentStatus;
  final double amountPaid;
  final double changeAmount;
  final String? customerId;
  final String? customerName;
  final String cashierId;
  final String cashierName;
  final String? notes;
  final bool isOffline;
  final DateTime? syncedAt;
  final String? localId;
  final DateTime createdAt;

  Transaction({
    required this.id,
    required this.storeId,
    required this.transactionNumber,
    required this.transactionDate,
    required this.items,
    required this.itemCount,
    required this.totalQuantity,
    required this.subtotal,
    required this.discountAmount,
    required this.taxAmount,
    required this.grandTotal,
    required this.paymentMethod,
    required this.paymentStatus,
    required this.amountPaid,
    required this.changeAmount,
    this.customerId,
    this.customerName,
    required this.cashierId,
    required this.cashierName,
    this.notes,
    required this.isOffline,
    this.syncedAt,
    this.localId,
    required this.createdAt,
  });

  factory Transaction.fromFirestore(DocumentSnapshot doc) {
    final data = doc.data() as Map<String, dynamic>;
    return Transaction(
      id: doc.id,
      storeId: data['storeId'] ?? '',
      transactionNumber: data['transactionNumber'] ?? '',
      transactionDate: (data['transactionDate'] as Timestamp).toDate(),
      items: [], // Items loaded separately from subcollection
      itemCount: data['itemCount'] ?? 0,
      totalQuantity: data['totalQuantity'] ?? 0,
      subtotal: (data['subtotal'] ?? 0).toDouble(),
      discountAmount: (data['discountAmount'] ?? 0).toDouble(),
      taxAmount: (data['taxAmount'] ?? 0).toDouble(),
      grandTotal: (data['grandTotal'] ?? 0).toDouble(),
      paymentMethod: PaymentMethod.values.firstWhere(
        (e) => e.name == data['paymentMethod'],
        orElse: () => PaymentMethod.cash,
      ),
      paymentStatus: PaymentStatus.values.firstWhere(
        (e) => e.name == data['paymentStatus'],
        orElse: () => PaymentStatus.pending,
      ),
      amountPaid: (data['amountPaid'] ?? 0).toDouble(),
      changeAmount: (data['changeAmount'] ?? 0).toDouble(),
      customerId: data['customerId'],
      customerName: data['customerName'],
      cashierId: data['cashierId'] ?? '',
      cashierName: data['cashierName'] ?? '',
      notes: data['notes'],
      isOffline: data['isOffline'] ?? false,
      syncedAt: data['syncedAt']?.toDate(),
      localId: data['localId'],
      createdAt: (data['createdAt'] as Timestamp?)?.toDate() ?? DateTime.now(),
    );
  }

  Map<String, dynamic> toMap() {
    return {
      'storeId': storeId,
      'transactionNumber': transactionNumber,
      'transactionDate': Timestamp.fromDate(transactionDate),
      'itemCount': itemCount,
      'totalQuantity': totalQuantity,
      'subtotal': subtotal,
      'discountAmount': discountAmount,
      'taxAmount': taxAmount,
      'grandTotal': grandTotal,
      'paymentMethod': paymentMethod.name,
      'paymentStatus': paymentStatus.name,
      'amountPaid': amountPaid,
      'changeAmount': changeAmount,
      'customerId': customerId,
      'customerName': customerName,
      'cashierId': cashierId,
      'cashierName': cashierName,
      'notes': notes,
      'isOffline': isOffline,
      'syncedAt': syncedAt != null ? Timestamp.fromDate(syncedAt!) : null,
      'localId': localId,
      'createdAt': Timestamp.fromDate(createdAt),
      'updatedAt': Timestamp.now(),
    };
  }
}
