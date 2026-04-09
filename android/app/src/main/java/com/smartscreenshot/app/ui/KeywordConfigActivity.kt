package com.smartscreenshot.app.ui

import android.os.Bundle
import android.view.LayoutInflater
import android.widget.EditText
import android.widget.Toast
import androidx.appcompat.app.AlertDialog
import androidx.appcompat.app.AppCompatActivity
import androidx.lifecycle.lifecycleScope
import androidx.recyclerview.widget.LinearLayoutManager
import com.smartscreenshot.app.R
import com.smartscreenshot.app.databinding.ActivityKeywordConfigBinding
import com.smartscreenshot.app.keyword.KeywordManager
import com.smartscreenshot.app.model.KeywordMapping
import com.smartscreenshot.app.network.ApiClient
import com.smartscreenshot.app.ui.adapters.CategoryAdapter
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext

/**
 * Activity for managing custom keyword-to-category mappings.
 * Users can:
 * - View all categories and their keywords
 * - Add new categories with keywords
 * - Edit existing categories
 * - Delete categories
 * - Sync with backend
 */
class KeywordConfigActivity : AppCompatActivity() {

    private lateinit var binding: ActivityKeywordConfigBinding
    private lateinit var keywordManager: KeywordManager
    private lateinit var categoryAdapter: CategoryAdapter

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityKeywordConfigBinding.inflate(layoutInflater)
        setContentView(binding.root)

        // Enable back button in toolbar
        supportActionBar?.setDisplayHomeAsUpEnabled(true)
        title = "Keyword Settings"

        keywordManager = KeywordManager(this)

        setupRecyclerView()
        setupClickListeners()
        loadKeywords()
    }

    private fun setupRecyclerView() {
        categoryAdapter = CategoryAdapter(
            onEdit = { mapping -> showEditDialog(mapping) },
            onDelete = { mapping -> confirmDelete(mapping) }
        )
        binding.rvCategories.apply {
            layoutManager = LinearLayoutManager(this@KeywordConfigActivity)
            adapter = categoryAdapter
        }
    }

    private fun setupClickListeners() {
        // Add new category button
        binding.fabAddCategory.setOnClickListener {
            showAddDialog()
        }

        // Sync with backend button
        binding.btnSyncBackend.setOnClickListener {
            syncWithBackend()
        }

        // Reset to defaults button
        binding.btnResetDefaults.setOnClickListener {
            AlertDialog.Builder(this)
                .setTitle("Reset to Defaults")
                .setMessage("This will replace all your custom keywords with the defaults. Continue?")
                .setPositiveButton("Reset") { _, _ ->
                    keywordManager.saveMappings(keywordManager.getDefaultMappings())
                    loadKeywords()
                    Toast.makeText(this, "Reset to defaults", Toast.LENGTH_SHORT).show()
                }
                .setNegativeButton("Cancel", null)
                .show()
        }
    }

    /**
     * Load keyword mappings from local storage and display them.
     */
    private fun loadKeywords() {
        val mappings = keywordManager.getAllMappings()
        categoryAdapter.updateData(mappings)
        binding.tvTotalCategories.text = "Total Categories: ${mappings.size}"
    }

    /**
     * Show dialog to add a new category with keywords.
     */
    private fun showAddDialog() {
        val dialogView = LayoutInflater.from(this).inflate(R.layout.dialog_add_category, null)
        val etCategory = dialogView.findViewById<EditText>(R.id.etCategoryName)
        val etKeywords = dialogView.findViewById<EditText>(R.id.etKeywords)

        AlertDialog.Builder(this)
            .setTitle("Add Category")
            .setView(dialogView)
            .setPositiveButton("Add") { _, _ ->
                val category = etCategory.text.toString().trim()
                val keywords = etKeywords.text.toString()
                    .split(",")
                    .map { it.trim().lowercase() }
                    .filter { it.isNotEmpty() }

                if (category.isNotEmpty() && keywords.isNotEmpty()) {
                    val mapping = KeywordMapping(category = category, keywords = keywords)
                    keywordManager.addOrUpdateMapping(mapping)
                    loadKeywords()
                    Toast.makeText(this, "Added category: $category", Toast.LENGTH_SHORT).show()
                } else {
                    Toast.makeText(this, "Please enter both category and keywords", Toast.LENGTH_SHORT).show()
                }
            }
            .setNegativeButton("Cancel", null)
            .show()
    }

    /**
     * Show dialog to edit an existing category.
     */
    private fun showEditDialog(mapping: KeywordMapping) {
        val dialogView = LayoutInflater.from(this).inflate(R.layout.dialog_add_category, null)
        val etCategory = dialogView.findViewById<EditText>(R.id.etCategoryName)
        val etKeywords = dialogView.findViewById<EditText>(R.id.etKeywords)

        // Pre-fill with existing data
        etCategory.setText(mapping.category)
        etCategory.isEnabled = false // Don't allow changing category name during edit
        etKeywords.setText(mapping.keywords.joinToString(", "))

        AlertDialog.Builder(this)
            .setTitle("Edit: ${mapping.category}")
            .setView(dialogView)
            .setPositiveButton("Save") { _, _ ->
                val keywords = etKeywords.text.toString()
                    .split(",")
                    .map { it.trim().lowercase() }
                    .filter { it.isNotEmpty() }

                if (keywords.isNotEmpty()) {
                    val updated = KeywordMapping(category = mapping.category, keywords = keywords)
                    keywordManager.addOrUpdateMapping(updated)
                    loadKeywords()
                    Toast.makeText(this, "Updated: ${mapping.category}", Toast.LENGTH_SHORT).show()
                }
            }
            .setNegativeButton("Cancel", null)
            .show()
    }

    /**
     * Confirm and delete a category.
     */
    private fun confirmDelete(mapping: KeywordMapping) {
        AlertDialog.Builder(this)
            .setTitle("Delete Category")
            .setMessage("Delete '${mapping.category}' and all its keywords?")
            .setPositiveButton("Delete") { _, _ ->
                keywordManager.deleteMapping(mapping.category)
                loadKeywords()
                Toast.makeText(this, "Deleted: ${mapping.category}", Toast.LENGTH_SHORT).show()
            }
            .setNegativeButton("Cancel", null)
            .show()
    }

    /**
     * Sync local keyword mappings with the backend.
     * Downloads keywords from backend and merges with local.
     */
    private fun syncWithBackend() {
        binding.btnSyncBackend.isEnabled = false
        binding.btnSyncBackend.text = "Syncing..."

        lifecycleScope.launch {
            try {
                // Upload local keywords to backend
                val localMappings = keywordManager.getAllMappings()
                withContext(Dispatchers.IO) {
                    for (mapping in localMappings) {
                        ApiClient.apiService.saveKeywords(mapping)
                    }
                }

                // Download from backend (may include changes from other devices)
                val response = withContext(Dispatchers.IO) {
                    ApiClient.apiService.getKeywords()
                }

                if (response.isSuccessful && response.body() != null) {
                    keywordManager.saveMappings(response.body()!!)
                    loadKeywords()
                    Toast.makeText(this@KeywordConfigActivity, "Synced with backend!", Toast.LENGTH_SHORT).show()
                } else {
                    Toast.makeText(this@KeywordConfigActivity, "Sync failed: server error", Toast.LENGTH_SHORT).show()
                }
            } catch (e: Exception) {
                Toast.makeText(this@KeywordConfigActivity, "Sync failed: ${e.message}", Toast.LENGTH_SHORT).show()
            } finally {
                binding.btnSyncBackend.isEnabled = true
                binding.btnSyncBackend.text = "Sync with Backend"
            }
        }
    }

    override fun onSupportNavigateUp(): Boolean {
        onBackPressedDispatcher.onBackPressed()
        return true
    }
}
