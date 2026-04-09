package com.smartscreenshot.app.ui.adapters

import android.view.LayoutInflater
import android.view.ViewGroup
import androidx.recyclerview.widget.RecyclerView
import com.smartscreenshot.app.databinding.ItemCategoryBinding
import com.smartscreenshot.app.model.KeywordMapping

/**
 * RecyclerView adapter for displaying category keyword mappings.
 * Shows category name, keyword count, keyword list, and edit/delete buttons.
 */
class CategoryAdapter(
    private val onEdit: (KeywordMapping) -> Unit,
    private val onDelete: (KeywordMapping) -> Unit
) : RecyclerView.Adapter<CategoryAdapter.CategoryViewHolder>() {

    private var categories: List<KeywordMapping> = emptyList()

    fun updateData(newData: List<KeywordMapping>) {
        categories = newData
        notifyDataSetChanged()
    }

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): CategoryViewHolder {
        val binding = ItemCategoryBinding.inflate(
            LayoutInflater.from(parent.context), parent, false
        )
        return CategoryViewHolder(binding)
    }

    override fun onBindViewHolder(holder: CategoryViewHolder, position: Int) {
        holder.bind(categories[position])
    }

    override fun getItemCount() = categories.size

    inner class CategoryViewHolder(
        private val binding: ItemCategoryBinding
    ) : RecyclerView.ViewHolder(binding.root) {

        fun bind(mapping: KeywordMapping) {
            binding.tvCategoryName.text = mapping.category
            binding.tvKeywordCount.text = "${mapping.keywords.size} keywords"
            binding.tvKeywords.text = mapping.keywords.joinToString(", ")

            binding.btnEdit.setOnClickListener { onEdit(mapping) }
            binding.btnDelete.setOnClickListener { onDelete(mapping) }
        }
    }
}
