import 'package:cloud_firestore/cloud_firestore.dart';

class Product {
  final String id;
  final String storeId;
  final String name;
  final String? description;
  final String sku;
  final String? barcode;
  final String categoryId;
  final String categoryName;
  final double costPrice;
  final double sellingPrice;
  final double? discountPrice;
  final DateTime? discountEndDate;
  final int stock;
  final int minStock;
  final String unit;
  final List<String> images;
  final String? thumbnailURL;
  final bool isActive;
  final bool isFeatured;
  final DateTime createdAt;
  final DateTime updatedAt;

  Product({
    required this.id,
    required this.storeId,
    required this.name,
    this.description,
    required this.sku,
    this.barcode,
    required this.categoryId,
    required this.categoryName,
    required this.costPrice,
    required this.sellingPrice,
    this.discountPrice,
    this.discountEndDate,
    required this.stock,
    required this.minStock,
    required this.unit,
    required this.images,
    this.thumbnailURL,
    required this.isActive,
    required this.isFeatured,
    required this.createdAt,
    required this.updatedAt,
  });

  factory Product.fromFirestore(DocumentSnapshot doc) {
    final data = doc.data() as Map<String, dynamic>;
    return Product(
      id: doc.id,
      storeId: data['storeId'] ?? '',
      name: data['name'] ?? '',
      description: data['description'],
      sku: data['sku'] ?? '',
      barcode: data['barcode'],
      categoryId: data['categoryId'] ?? '',
      categoryName: data['categoryName'] ?? '',
      costPrice: (data['costPrice'] ?? 0).toDouble(),
      sellingPrice: (data['sellingPrice'] ?? 0).toDouble(),
      discountPrice: data['discountPrice']?.toDouble(),
      discountEndDate: data['discountEndDate']?.toDate(),
      stock: data['stock'] ?? 0,
      minStock: data['minStock'] ?? 0,
      unit: data['unit'] ?? 'pcs',
      images: List<String>.from(data['images'] ?? []),
      thumbnailURL: data['thumbnailURL'],
      isActive: data['isActive'] ?? true,
      isFeatured: data['isFeatured'] ?? false,
      createdAt: (data['createdAt'] as Timestamp?)?.toDate() ?? DateTime.now(),
      updatedAt: (data['updatedAt'] as Timestamp?)?.toDate() ?? DateTime.now(),
    );
  }

  Map<String, dynamic> toMap() {
    return {
      'storeId': storeId,
      'name': name,
      'description': description,
      'sku': sku,
      'barcode': barcode,
      'categoryId': categoryId,
      'categoryName': categoryName,
      'costPrice': costPrice,
      'sellingPrice': sellingPrice,
      'discountPrice': discountPrice,
      'discountEndDate': discountEndDate != null
          ? Timestamp.fromDate(discountEndDate!)
          : null,
      'stock': stock,
      'minStock': minStock,
      'unit': unit,
      'images': images,
      'thumbnailURL': thumbnailURL,
      'isActive': isActive,
      'isFeatured': isFeatured,
      'createdAt': Timestamp.fromDate(createdAt),
      'updatedAt': Timestamp.fromDate(updatedAt),
    };
  }

  // Get effective price (considering discount)
  double get effectivePrice {
    if (discountPrice != null &&
        discountEndDate != null &&
        discountEndDate!.isAfter(DateTime.now())) {
      return discountPrice!;
    }
    return sellingPrice;
  }

  // Check if low stock
  bool get isLowStock => stock <= minStock && stock > 0;

  // Check if out of stock
  bool get isOutOfStock => stock <= 0;

  Product copyWith({
    String? id,
    String? storeId,
    String? name,
    String? description,
    String? sku,
    String? barcode,
    String? categoryId,
    String? categoryName,
    double? costPrice,
    double? sellingPrice,
    double? discountPrice,
    DateTime? discountEndDate,
    int? stock,
    int? minStock,
    String? unit,
    List<String>? images,
    String? thumbnailURL,
    bool? isActive,
    bool? isFeatured,
    DateTime? createdAt,
    DateTime? updatedAt,
  }) {
    return Product(
      id: id ?? this.id,
      storeId: storeId ?? this.storeId,
      name: name ?? this.name,
      description: description ?? this.description,
      sku: sku ?? this.sku,
      barcode: barcode ?? this.barcode,
      categoryId: categoryId ?? this.categoryId,
      categoryName: categoryName ?? this.categoryName,
      costPrice: costPrice ?? this.costPrice,
      sellingPrice: sellingPrice ?? this.sellingPrice,
      discountPrice: discountPrice ?? this.discountPrice,
      discountEndDate: discountEndDate ?? this.discountEndDate,
      stock: stock ?? this.stock,
      minStock: minStock ?? this.minStock,
      unit: unit ?? this.unit,
      images: images ?? this.images,
      thumbnailURL: thumbnailURL ?? this.thumbnailURL,
      isActive: isActive ?? this.isActive,
      isFeatured: isFeatured ?? this.isFeatured,
      createdAt: createdAt ?? this.createdAt,
      updatedAt: updatedAt ?? this.updatedAt,
    );
  }
}
