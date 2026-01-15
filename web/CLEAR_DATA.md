# Clear All Firestore Data

## Quick Delete via Firebase Console
1. Go to: https://console.firebase.google.com/project/stockmate-dc136/firestore/data
2. For each collection (products, categories, transactions, staff):
   - Click the 3 dots menu
   - Select "Delete collection"
   - Confirm deletion

## Alternative: Using Firebase CLI
If you have firebase-tools installed, you can use:

```bash
# Delete products collection
firebase firestore:delete products --project stockmate-dc136 --recursive --yes

# Delete categories collection  
firebase firestore:delete categories --project stockmate-dc136 --recursive --yes

# Delete transactions collection
firebase firestore:delete transactions --project stockmate-dc136 --recursive --yes

# Delete staff collection
firebase firestore:delete staff --project stockmate-dc136 --recursive --yes
```

⚠️ **WARNING**: This will permanently delete all data in these collections!

## After Deletion
1. Refresh your web app
2. All counters should show 0
3. No transactions or products will be listed
4. You can start fresh with your own data
