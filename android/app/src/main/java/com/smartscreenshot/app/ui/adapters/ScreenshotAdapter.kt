package com.smartscreenshot.app.ui.adapters

import android.graphics.BitmapFactory
import android.view.LayoutInflater
import android.view.ViewGroup
import androidx.recyclerview.widget.RecyclerView
import com.smartscreenshot.app.databinding.ItemScreenshotBinding
import java.io.File
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale

/**
 * RecyclerView adapter for displaying screenshot files.
 * Shows thumbnail, file name, category (parent folder), and date.
 */
class ScreenshotAdapter : RecyclerView.Adapter<ScreenshotAdapter.ScreenshotViewHolder>() {

    private var screenshots: List<File> = emptyList()

    fun updateData(newData: List<File>) {
        screenshots = newData
        notifyDataSetChanged()
    }

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): ScreenshotViewHolder {
        val binding = ItemScreenshotBinding.inflate(
            LayoutInflater.from(parent.context), parent, false
        )
        return ScreenshotViewHolder(binding)
    }

    override fun onBindViewHolder(holder: ScreenshotViewHolder, position: Int) {
        holder.bind(screenshots[position])
    }

    override fun getItemCount() = screenshots.size

    inner class ScreenshotViewHolder(
        private val binding: ItemScreenshotBinding
    ) : RecyclerView.ViewHolder(binding.root) {

        fun bind(file: File) {
            // File name
            binding.tvFileName.text = file.name

            // Category (parent folder name)
            binding.tvCategory.text = file.parentFile?.name ?: "Unknown"

            // Date
            val dateFormat = SimpleDateFormat("MMM dd, yyyy HH:mm", Locale.getDefault())
            binding.tvDate.text = dateFormat.format(Date(file.lastModified()))

            // Load thumbnail (downsampled for performance)
            try {
                val options = BitmapFactory.Options().apply {
                    inSampleSize = 4 // Load at 1/4 resolution
                }
                val bitmap = BitmapFactory.decodeFile(file.absolutePath, options)
                binding.ivThumbnail.setImageBitmap(bitmap)
            } catch (e: Exception) {
                // Use placeholder if image can't be loaded
                binding.ivThumbnail.setImageResource(android.R.drawable.ic_menu_gallery)
            }
        }
    }
}
