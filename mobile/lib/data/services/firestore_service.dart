import 'package:cloud_firestore/cloud_firestore.dart';

// ===================== PRODUCTS =====================
class Product {
  final String? id;
  final String name;
  final String sku;
  final String? barcode;
  final String category;
  final double costPrice;
  final double sellingPrice;
  final int stock;
  final int minStock;
  final String status;
  final DateTime? createdAt;
  final DateTime? updatedAt;

  Product({
    this.id,
    required this.name,
    required this.sku,
    this.barcode,
    required this.category,
    required this.costPrice,
    required this.sellingPrice,
    required this.stock,
    required this.minStock,
    required this.status,
    this.createdAt,
    this.updatedAt,
  });

  factory Product.fromFirestore(DocumentSnapshot doc) {
    final data = doc.data() as Map<String, dynamic>;
    return Product(
      id: doc.id,
      name: data['name'] ?? '',
      sku: data['sku'] ?? '',
      barcode: data['barcode'],
      category: data['category'] ?? '',
      costPrice: (data['costPrice'] ?? 0).toDouble(),
      sellingPrice: (data['sellingPrice'] ?? 0).toDouble(),
      stock: data['stock'] ?? 0,
      minStock: data['minStock'] ?? 0,
      status: data['status'] ?? 'active',
      createdAt: (data['createdAt'] as Timestamp?)?.toDate(),
      updatedAt: (data['updatedAt'] as Timestamp?)?.toDate(),
    );
  }

  Map<String, dynamic> toFirestore() {
    return {
      'name': name,
      'sku': sku,
      'barcode': barcode,
      'category': category,
      'costPrice': costPrice,
      'sellingPrice': sellingPrice,
      'stock': stock,
      'minStock': minStock,
      'status': status,
      'createdAt': createdAt != null ? Timestamp.fromDate(createdAt!) : FieldValue.serverTimestamp(),
      'updatedAt': FieldValue.serverTimestamp(),
    };
  }
}

class ProductsService {
  final FirebaseFirestore _firestore = FirebaseFirestore.instance;

  // Get all products
  Future<List<Product>> getAll() async {
    final snapshot = await _firestore.collection('products').get();
    return snapshot.docs.map((doc) => Product.fromFirestore(doc)).toList();
  }

  // Get products stream (real-time)
  Stream<List<Product>> getAllStream() {
    return _firestore.collection('products').snapshots().map(
          (snapshot) => snapshot.docs.map((doc) => Product.fromFirestore(doc)).toList(),
        );
  }

  // Get product by ID
  Future<Product?> getById(String id) async {
    final doc = await _firestore.collection('products').doc(id).get();
    if (doc.exists) {
      return Product.fromFirestore(doc);
    }
    return null;
  }

  // Add product
  Future<String> add(Product product) async {
    final docRef = await _firestore.collection('products').add(product.toFirestore());
    return docRef.id;
  }

  // Update product
  Future<void> update(String id, Product product) async {
    await _firestore.collection('products').doc(id).update(product.toFirestore());
  }

  // Delete product
  Future<void> delete(String id) async {
    await _firestore.collection('products').doc(id).delete();
  }

  // Get products by category
  Future<List<Product>> getByCategory(String category) async {
    final snapshot = await _firestore
        .collection('products')
        .where('category', isEqualTo: category)
        .get();
    return snapshot.docs.map((doc) => Product.fromFirestore(doc)).toList();
  }
}

// ===================== CATEGORIES =====================
class Category {
  final String? id;
  final String name;
  final String? icon;
  final String? color;
  final int? productCount;
  final DateTime? createdAt;
  final DateTime? updatedAt;

  Category({
    this.id,
    required this.name,
    this.icon,
    this.color,
    this.productCount,
    this.createdAt,
    this.updatedAt,
  });

  factory Category.fromFirestore(DocumentSnapshot doc) {
    final data = doc.data() as Map<String, dynamic>;
    return Category(
      id: doc.id,
      name: data['name'] ?? '',
      icon: data['icon'],
      color: data['color'],
      productCount: data['productCount'] ?? 0,
      createdAt: (data['createdAt'] as Timestamp?)?.toDate(),
      updatedAt: (data['updatedAt'] as Timestamp?)?.toDate(),
    );
  }

  Map<String, dynamic> toFirestore() {
    return {
      'name': name,
      'icon': icon,
      'color': color,
      'productCount': productCount ?? 0,
      'createdAt': createdAt != null ? Timestamp.fromDate(createdAt!) : FieldValue.serverTimestamp(),
      'updatedAt': FieldValue.serverTimestamp(),
    };
  }
}

class CategoriesService {
  final FirebaseFirestore _firestore = FirebaseFirestore.instance;

  Future<List<Category>> getAll() async {
    final snapshot = await _firestore.collection('categories').get();
    return snapshot.docs.map((doc) => Category.fromFirestore(doc)).toList();
  }

  Stream<List<Category>> getAllStream() {
    return _firestore.collection('categories').snapshots().map(
          (snapshot) => snapshot.docs.map((doc) => Category.fromFirestore(doc)).toList(),
        );
  }
}

// ===================== TRANSACTIONS =====================
class TransactionItem {
  final String productId;
  final String productName;
  final int quantity;
  final double price;
  final double subtotal;

  TransactionItem({
    required this.productId,
    required this.productName,
    required this.quantity,
    required this.price,
    required this.subtotal,
  });

  factory TransactionItem.fromMap(Map<String, dynamic> data) {
    return TransactionItem(
      productId: data['productId'] ?? '',
      productName: data['productName'] ?? '',
      quantity: data['quantity'] ?? 0,
      price: (data['price'] ?? 0).toDouble(),
      subtotal: (data['subtotal'] ?? 0).toDouble(),
    );
  }

  Map<String, dynamic> toMap() {
    return {
      'productId': productId,
      'productName': productName,
      'quantity': quantity,
      'price': price,
      'subtotal': subtotal,
    };
  }
}

class Transaction {
  final String? id;
  final String transactionNumber;
  final DateTime date;
  final String? customerId;
  final String? customerName;
  final String? cashierId;
  final String cashierName;
  final List<TransactionItem> items;
  final double subtotal;
  final double tax;
  final double discount;
  final double total;
  final String paymentMethod;
  final double paymentAmount;
  final double change;
  final String status;
  final String? notes;
  final DateTime? createdAt;
  final DateTime? updatedAt;

  Transaction({
    this.id,
    required this.transactionNumber,
    required this.date,
    this.customerId,
    this.customerName,
    this.cashierId,
    required this.cashierName,
    required this.items,
    required this.subtotal,
    required this.tax,
    required this.discount,
    required this.total,
    required this.paymentMethod,
    required this.paymentAmount,
    required this.change,
    required this.status,
    this.notes,
    this.createdAt,
    this.updatedAt,
  });

  factory Transaction.fromFirestore(DocumentSnapshot doc) {
    final data = doc.data() as Map<String, dynamic>;
    final itemsList = (data['items'] as List<dynamic>?)
            ?.map((item) => TransactionItem.fromMap(item as Map<String, dynamic>))
            .toList() ??
        [];

    return Transaction(
      id: doc.id,
      transactionNumber: data['transactionNumber'] ?? '',
      date: (data['date'] as Timestamp).toDate(),
      customerId: data['customerId'],
      customerName: data['customerName'],
      cashierId: data['cashierId'],
      cashierName: data['cashierName'] ?? '',
      items: itemsList,
      subtotal: (data['subtotal'] ?? 0).toDouble(),
      tax: (data['tax'] ?? 0).toDouble(),
      discount: (data['discount'] ?? 0).toDouble(),
      total: (data['total'] ?? 0).toDouble(),
      paymentMethod: data['paymentMethod'] ?? 'cash',
      paymentAmount: (data['paymentAmount'] ?? 0).toDouble(),
      change: (data['change'] ?? 0).toDouble(),
      status: data['status'] ?? 'completed',
      notes: data['notes'],
      createdAt: (data['createdAt'] as Timestamp?)?.toDate(),
      updatedAt: (data['updatedAt'] as Timestamp?)?.toDate(),
    );
  }

  Map<String, dynamic> toFirestore() {
    return {
      'transactionNumber': transactionNumber,
      'date': Timestamp.fromDate(date),
      'customerId': customerId,
      'customerName': customerName,
      'cashierId': cashierId,
      'cashierName': cashierName,
      'items': items.map((item) => item.toMap()).toList(),
      'subtotal': subtotal,
      'tax': tax,
      'discount': discount,
      'total': total,
      'paymentMethod': paymentMethod,
      'paymentAmount': paymentAmount,
      'change': change,
      'status': status,
      'notes': notes,
      'createdAt': createdAt != null ? Timestamp.fromDate(createdAt!) : FieldValue.serverTimestamp(),
      'updatedAt': FieldValue.serverTimestamp(),
    };
  }
}

class TransactionsService {
  final FirebaseFirestore _firestore = FirebaseFirestore.instance;

  Future<List<Transaction>> getAll() async {
    final snapshot = await _firestore
        .collection('transactions')
        .orderBy('date', descending: true)
        .get();
    return snapshot.docs.map((doc) => Transaction.fromFirestore(doc)).toList();
  }

  Stream<List<Transaction>> getAllStream() {
    return _firestore
        .collection('transactions')
        .orderBy('date', descending: true)
        .snapshots()
        .map((snapshot) =>
            snapshot.docs.map((doc) => Transaction.fromFirestore(doc)).toList());
  }

  Future<String> add(Transaction transaction) async {
    // Generate transaction number
    final now = DateTime.now();
    final dateStr = '${now.year}${now.month.toString().padLeft(2, '0')}${now.day.toString().padLeft(2, '0')}';
    final timeStr = now.millisecondsSinceEpoch.toString().substring(10);
    final transactionNumber = 'TRX-$dateStr-$timeStr';

    final transactionWithNumber = Transaction(
      transactionNumber: transactionNumber,
      date: transaction.date,
      customerName: transaction.customerName,
      cashierName: transaction.cashierName,
      items: transaction.items,
      subtotal: transaction.subtotal,
      tax: transaction.tax,
      discount: transaction.discount,
      total: transaction.total,
      paymentMethod: transaction.paymentMethod,
      paymentAmount: transaction.paymentAmount,
      change: transaction.change,
      status: transaction.status,
      notes: transaction.notes,
    );

    final docRef = await _firestore.collection('transactions').add(transactionWithNumber.toFirestore());

    // Update product stock
    for (final item in transaction.items) {
      final productDoc = _firestore.collection('products').doc(item.productId);
      await _firestore.runTransaction((txn) async {
        final productSnapshot = await txn.get(productDoc);
        if (productSnapshot.exists) {
          final currentStock = productSnapshot.data()?['stock'] ?? 0;
          txn.update(productDoc, {
            'stock': currentStock - item.quantity,
            'updatedAt': FieldValue.serverTimestamp(),
          });
        }
      });
    }

    return docRef.id;
  }
}
