package com.smartscreenshot.app.ui

import android.os.Bundle
import android.view.View
import android.widget.AdapterView
import android.widget.ArrayAdapter
import androidx.appcompat.app.AppCompatActivity
import androidx.recyclerview.widget.LinearLayoutManager
import com.smartscreenshot.app.databinding.ActivityScreenshotListBinding
import com.smartscreenshot.app.file.FileManager
import com.smartscreenshot.app.ui.adapters.ScreenshotAdapter
import java.io.File

/**
 * Activity that displays screenshots organized by category.
 * Users can filter by category and view screenshots in each folder.
 */
class ScreenshotListActivity : AppCompatActivity() {

    private lateinit var binding: ActivityScreenshotListBinding
    private lateinit var fileManager: FileManager
    private lateinit var screenshotAdapter: ScreenshotAdapter

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityScreenshotListBinding.inflate(layoutInflater)
        setContentView(binding.root)

        supportActionBar?.setDisplayHomeAsUpEnabled(true)
        title = "Screenshots"

        fileManager = FileManager(this)

        setupRecyclerView()
        setupCategoryFilter()
        loadScreenshots("All")
    }

    private fun setupRecyclerView() {
        screenshotAdapter = ScreenshotAdapter()
        binding.rvScreenshots.apply {
            layoutManager = LinearLayoutManager(this@ScreenshotListActivity)
            adapter = screenshotAdapter
        }
    }

    /**
     * Setup the category dropdown filter.
     */
    private fun setupCategoryFilter() {
        val categories = mutableListOf("All")
        categories.addAll(fileManager.getExistingCategories().sorted())

        val spinnerAdapter = ArrayAdapter(this, android.R.layout.simple_spinner_item, categories)
        spinnerAdapter.setDropDownViewResource(android.R.layout.simple_spinner_dropdown_item)
        binding.spinnerCategory.adapter = spinnerAdapter

        binding.spinnerCategory.onItemSelectedListener = object : AdapterView.OnItemSelectedListener {
            override fun onItemSelected(parent: AdapterView<*>?, view: View?, position: Int, id: Long) {
                loadScreenshots(categories[position])
            }
            override fun onNothingSelected(parent: AdapterView<*>?) {}
        }
    }

    /**
     * Load screenshots from the selected category folder.
     */
    private fun loadScreenshots(category: String) {
        val screenshots: List<File> = if (category == "All") {
            // Get screenshots from all categories
            fileManager.getExistingCategories().flatMap { cat ->
                fileManager.getScreenshotsInCategory(cat).map { file ->
                    file // The adapter will show the parent folder name as category
                }
            }.sortedByDescending { it.lastModified() }
        } else {
            fileManager.getScreenshotsInCategory(category)
        }

        screenshotAdapter.updateData(screenshots)

        // Show/hide empty state
        if (screenshots.isEmpty()) {
            binding.tvEmptyState.visibility = View.VISIBLE
            binding.rvScreenshots.visibility = View.GONE
        } else {
            binding.tvEmptyState.visibility = View.GONE
            binding.rvScreenshots.visibility = View.VISIBLE
        }

        binding.tvScreenshotCount.text = "${screenshots.size} screenshots"
    }

    override fun onSupportNavigateUp(): Boolean {
        onBackPressedDispatcher.onBackPressed()
        return true
    }
}
