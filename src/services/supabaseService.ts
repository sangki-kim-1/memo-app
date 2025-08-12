import { supabase } from '@/lib/supabase'
import { Memo, MemoFormData } from '@/types/memo'

export class SupabaseService {
  // 모든 메모 가져오기
  static async getMemos(): Promise<Memo[]> {
    const { data, error } = await supabase
      .from('memos')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching memos:', error)
      throw new Error('Failed to fetch memos')
    }

    // 데이터베이스 컬럼명을 TypeScript 인터페이스에 맞게 변환
    return data.map(memo => ({
      id: memo.id,
      title: memo.title,
      content: memo.content,
      category: memo.category,
      tags: memo.tags || [],
      createdAt: memo.created_at,
      updatedAt: memo.updated_at,
    }))
  }

  // 메모 생성
  static async createMemo(formData: MemoFormData): Promise<Memo> {
    const { data, error } = await supabase
      .from('memos')
      .insert([{
        title: formData.title,
        content: formData.content,
        category: formData.category,
        tags: formData.tags,
      }])
      .select()
      .single()

    if (error) {
      console.error('Error creating memo:', error)
      throw new Error('Failed to create memo')
    }

    // 데이터베이스 컬럼명을 TypeScript 인터페이스에 맞게 변환
    return {
      id: data.id,
      title: data.title,
      content: data.content,
      category: data.category,
      tags: data.tags || [],
      createdAt: data.created_at,
      updatedAt: data.updated_at,
    }
  }

  // 메모 업데이트
  static async updateMemo(id: string, formData: MemoFormData): Promise<Memo> {
    const { data, error } = await supabase
      .from('memos')
      .update({
        title: formData.title,
        content: formData.content,
        category: formData.category,
        tags: formData.tags,
      })
      .eq('id', id)
      .select()
      .single()

    if (error) {
      console.error('Error updating memo:', error)
      throw new Error('Failed to update memo')
    }

    // 데이터베이스 컬럼명을 TypeScript 인터페이스에 맞게 변환
    return {
      id: data.id,
      title: data.title,
      content: data.content,
      category: data.category,
      tags: data.tags || [],
      createdAt: data.created_at,
      updatedAt: data.updated_at,
    }
  }

  // 메모 삭제
  static async deleteMemo(id: string): Promise<void> {
    const { error } = await supabase
      .from('memos')
      .delete()
      .eq('id', id)

    if (error) {
      console.error('Error deleting memo:', error)
      throw new Error('Failed to delete memo')
    }
  }

  // 특정 메모 가져오기
  static async getMemoById(id: string): Promise<Memo | null> {
    const { data, error } = await supabase
      .from('memos')
      .select('*')
      .eq('id', id)
      .single()

    if (error) {
      if (error.code === 'PGRST116') {
        // No row found
        return null
      }
      console.error('Error fetching memo:', error)
      throw new Error('Failed to fetch memo')
    }

    // 데이터베이스 컬럼명을 TypeScript 인터페이스에 맞게 변환
    return {
      id: data.id,
      title: data.title,
      content: data.content,
      category: data.category,
      tags: data.tags || [],
      createdAt: data.created_at,
      updatedAt: data.updated_at,
    }
  }

  // 카테고리별 메모 가져오기
  static async getMemosByCategory(category: string): Promise<Memo[]> {
    if (category === 'all') {
      return this.getMemos()
    }

    const { data, error } = await supabase
      .from('memos')
      .select('*')
      .eq('category', category)
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching memos by category:', error)
      throw new Error('Failed to fetch memos by category')
    }

    // 데이터베이스 컬럼명을 TypeScript 인터페이스에 맞게 변환
    return data.map(memo => ({
      id: memo.id,
      title: memo.title,
      content: memo.content,
      category: memo.category,
      tags: memo.tags || [],
      createdAt: memo.created_at,
      updatedAt: memo.updated_at,
    }))
  }

  // 메모 검색
  static async searchMemos(query: string): Promise<Memo[]> {
    const { data, error } = await supabase
      .from('memos')
      .select('*')
      .or(`title.ilike.%${query}%,content.ilike.%${query}%`)
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error searching memos:', error)
      throw new Error('Failed to search memos')
    }

    // 데이터베이스 컬럼명을 TypeScript 인터페이스에 맞게 변환
    return data.map(memo => ({
      id: memo.id,
      title: memo.title,
      content: memo.content,
      category: memo.category,
      tags: memo.tags || [],
      createdAt: memo.created_at,
      updatedAt: memo.updated_at,
    }))
  }

  // 모든 메모 삭제 (개발용)
  static async clearAllMemos(): Promise<void> {
    const { error } = await supabase
      .from('memos')
      .delete()
      .neq('id', '00000000-0000-0000-0000-000000000000') // 모든 레코드 삭제

    if (error) {
      console.error('Error clearing all memos:', error)
      throw new Error('Failed to clear all memos')
    }
  }
}