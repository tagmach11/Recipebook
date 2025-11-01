import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useRecipeStore } from '@/stores/recipeStore'
import { RegisterStep, Ingredient, Tool, Step, Difficulty } from '@/types'
import { getIngredientIcon } from '@/utils/ingredientIcons'
import { Button } from '@/components/common/Button'
import './Register.css'

export const Register: React.FC = () => {
  const navigate = useNavigate()
  const addRecipe = useRecipeStore((state) => state.addRecipe)

  const [currentStep, setCurrentStep] = useState<RegisterStep>('basic')
  const [formData, setFormData] = useState({
    title: '',
    coverImage: '',
    servings: 2,
    totalTime: 30,
    difficulty: 'medium' as Difficulty,
    tags: [] as string[],
    ingredients: [] as Ingredient[],
    tools: [] as Tool[],
    steps: [] as Step[],
  })

  const updateFormData = (data: Partial<typeof formData>) => {
    setFormData((prev) => ({ ...prev, ...data }))
  }

  const steps: RegisterStep[] = ['basic', 'ingredients', 'tools', 'steps', 'preview']
  const currentStepIndex = steps.indexOf(currentStep)

  const handleNext = () => {
    if (currentStepIndex < steps.length - 1) {
      setCurrentStep(steps[currentStepIndex + 1])
    }
  }

  const handlePrev = () => {
    if (currentStepIndex > 0) {
      setCurrentStep(steps[currentStepIndex - 1])
    }
  }

  const handleSubmit = () => {
    const newRecipe = {
      ...formData,
      id: `recipe-${Date.now()}`,
      author: {
        id: 'current-user',
        name: '나',
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    addRecipe(newRecipe)
    navigate('/')
  }

  return (
    <div className="register-page">
      <div className="register-header">
        <h1 className="register-title">
          <span className="register-icon">✏️</span>
          레시피 등록
        </h1>
        <div className="register-progress">
          {steps.map((step, idx) => (
            <div
              key={step}
              className={`progress-dot ${idx <= currentStepIndex ? 'active' : ''}`}
            />
          ))}
        </div>
      </div>

      <div className="register-content">
        {currentStep === 'basic' && <BasicInfoStep formData={formData} updateFormData={updateFormData} />}
        {currentStep === 'ingredients' && <IngredientsStep formData={formData} updateFormData={updateFormData} />}
        {currentStep === 'tools' && <ToolsStep formData={formData} updateFormData={updateFormData} />}
        {currentStep === 'steps' && <StepsStep formData={formData} updateFormData={updateFormData} />}
        {currentStep === 'preview' && <PreviewStep formData={formData} />}
      </div>

      <div className="register-actions">
        {currentStepIndex > 0 && (
          <Button variant="outline" onClick={handlePrev}>
            이전
          </Button>
        )}
        {currentStepIndex < steps.length - 1 ? (
          <Button variant="primary" onClick={handleNext}>
            다음
          </Button>
        ) : (
          <Button variant="primary" onClick={handleSubmit}>
            레시피 공유하기
          </Button>
        )}
      </div>
    </div>
  )
}

// Step 1: 기본 정보
const BasicInfoStep: React.FC<{
  formData: any
  updateFormData: (data: any) => void
}> = ({ formData, updateFormData }) => {
  const handleTagAdd = (tag: string) => {
    if (tag && !formData.tags.includes(tag)) {
      updateFormData({ tags: [...formData.tags, tag] })
    }
  }

  const handleTagRemove = (tag: string) => {
    updateFormData({ tags: formData.tags.filter((t: string) => t !== tag) })
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        updateFormData({ coverImage: reader.result as string })
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <div className="register-step">
      <h2 className="step-title">기본 정보</h2>
      
      <div className="form-group">
        <label>레시피 사진</label>
        <div className="image-upload-container">
          {formData.coverImage ? (
            <div className="image-preview">
              <img src={formData.coverImage} alt="Preview" />
              <button
                type="button"
                className="image-remove-btn"
                onClick={() => updateFormData({ coverImage: '' })}
              >
                ✕
              </button>
            </div>
          ) : (
            <label className="image-upload-label">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="image-upload-input"
              />
              <div className="image-upload-placeholder">
                <span className="upload-icon">📷</span>
                <span>사진 추가하기</span>
              </div>
            </label>
          )}
        </div>
      </div>

      <div className="form-group">
        <label>레시피 이름</label>
        <input
          type="text"
          value={formData.title}
          onChange={(e) => updateFormData({ title: e.target.value })}
          placeholder="맛있는 레시피 이름을 입력하세요"
        />
      </div>
      <div className="form-group">
        <label>인분 수</label>
        <input
          type="number"
          value={formData.servings}
          onChange={(e) => updateFormData({ servings: parseInt(e.target.value) || 1 })}
        />
      </div>
      <div className="form-group">
        <label>총 조리 시간 (분)</label>
        <input
          type="number"
          value={formData.totalTime}
          onChange={(e) => updateFormData({ totalTime: parseInt(e.target.value) || 0 })}
        />
      </div>
      <div className="form-group">
        <label>난이도</label>
        <div className="difficulty-buttons">
          {(['easy', 'medium', 'hard'] as Difficulty[]).map((diff) => (
            <button
              key={diff}
              className={`difficulty-btn ${formData.difficulty === diff ? 'active' : ''}`}
              onClick={() => updateFormData({ difficulty: diff })}
            >
              {diff === 'easy' ? '쉬움' : diff === 'medium' ? '보통' : '어려움'}
            </button>
          ))}
        </div>
      </div>
      <div className="form-group">
        <label>태그</label>
        <div className="tag-input-wrapper">
          <input
            type="text"
            placeholder="태그를 입력하고 엔터"
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault()
                handleTagAdd(e.currentTarget.value)
                e.currentTarget.value = ''
              }
            }}
          />
        </div>
        <div className="tag-list">
          {formData.tags.map((tag: string) => (
            <span key={tag} className="tag" onClick={() => handleTagRemove(tag)}>
              {tag} ✕
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

// Step 2: 재료
const IngredientsStep: React.FC<{
  formData: any
  updateFormData: (data: any) => void
}> = ({ formData, updateFormData }) => {
  const units = ['g', 'ml', '개', '큰술', '작은술', '컵', '공기', 'Tbsp', 'tsp', '조금', '적당량', '줌']
  const [newIngredient, setNewIngredient] = useState({ name: '', amount: '', unit: units[0] })
  const [showUnitScroll, setShowUnitScroll] = useState(false)

  const addIngredient = () => {
    if (newIngredient.name) {
      updateFormData({
        ingredients: [
          ...formData.ingredients,
          { ...newIngredient, id: `ing-${Date.now()}` },
        ],
      })
      setNewIngredient({ name: '', amount: '', unit: units[0] })
    }
  }

  const removeIngredient = (id: string) => {
    updateFormData({
      ingredients: formData.ingredients.filter((ing: Ingredient) => ing.id !== id),
    })
  }

  const selectUnit = (unit: string) => {
    setNewIngredient({ ...newIngredient, unit })
    setShowUnitScroll(false)
  }

  return (
    <div className="register-step">
      <h2 className="step-title">재료</h2>
      <div className="ingredient-list">
        {formData.ingredients.map((ing: Ingredient) => (
          <div key={ing.id} className="ingredient-item">
            <span className="ingredient-item-icon">{getIngredientIcon(ing.name)}</span>
            <span>{ing.name}</span>
            <span>{ing.amount} {ing.unit}</span>
            <button onClick={() => removeIngredient(ing.id)}>✕</button>
          </div>
        ))}
      </div>
      <div className="ingredient-form-new">
        <div className="ingredient-form-row">
          <input
            type="text"
            className="ingredient-name-input"
            placeholder="재료명"
            value={newIngredient.name}
            onChange={(e) => setNewIngredient({ ...newIngredient, name: e.target.value })}
          />
          <input
            type="number"
            className="ingredient-amount-input"
            placeholder="수량"
            value={newIngredient.amount}
            onChange={(e) => setNewIngredient({ ...newIngredient, amount: e.target.value })}
            min="0"
            step="0.1"
          />
          <div className="unit-selector-wrapper">
            <button
              type="button"
              className="unit-selector-btn"
              onClick={() => setShowUnitScroll(!showUnitScroll)}
            >
              {newIngredient.unit} ▼
            </button>
            {showUnitScroll && (
              <div className="unit-scroll-menu">
                {units.map((unit) => (
                  <button
                    key={unit}
                    type="button"
                    className={`unit-option ${newIngredient.unit === unit ? 'selected' : ''}`}
                    onClick={() => selectUnit(unit)}
                  >
                    {unit}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
        <button className="ingredient-add-btn" onClick={addIngredient}>
          추가
        </button>
      </div>
    </div>
  )
}

// Step 3: 도구
const ToolsStep: React.FC<{
  formData: any
  updateFormData: (data: any) => void
}> = ({ formData, updateFormData }) => {
  const commonTools = ['팬', '냄비', '칼', '도마', '볼', '후라이팬', '오븐', '믹서']

  const addTool = (name: string) => {
    if (!formData.tools.some((t: Tool) => t.name === name)) {
      updateFormData({
        tools: [...formData.tools, { id: `tool-${Date.now()}`, name }],
      })
    }
  }

  const removeTool = (id: string) => {
    updateFormData({
      tools: formData.tools.filter((t: Tool) => t.id !== id),
    })
  }

  return (
    <div className="register-step">
      <h2 className="step-title">조리 도구</h2>
      <div className="selected-tools">
        {formData.tools.map((tool: Tool) => (
          <span key={tool.id} className="tool-tag" onClick={() => removeTool(tool.id)}>
            {tool.name} ✕
          </span>
        ))}
      </div>
      <div className="common-tools">
        {commonTools.map((tool) => (
          <button
            key={tool}
            className="common-tool-btn"
            onClick={() => addTool(tool)}
            disabled={formData.tools.some((t: Tool) => t.name === tool)}
          >
            {tool}
          </button>
        ))}
      </div>
    </div>
  )
}

// Step 4: 스텝 (핵심!)
const StepsStep: React.FC<{
  formData: any
  updateFormData: (data: any) => void
}> = ({ formData, updateFormData }) => {
  const [editingStep, setEditingStep] = useState<number | null>(null)
  const [currentStep, setCurrentStep] = useState({
    description: '',
    durationSec: 0,
    autoNext: false,
    tip: '',
  })

  const formatTimerDisplay = (seconds: number): string => {
    if (seconds < 60) return `${seconds}초`
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    if (secs === 0) return `${mins}분`
    return `${mins}분 ${secs}초`
  }

  const addStep = () => {
    updateFormData({
      steps: [
        ...formData.steps,
        {
          stepIndex: formData.steps.length + 1,
          ...currentStep,
        },
      ],
    })
    setCurrentStep({ description: '', durationSec: 0, autoNext: false, tip: '' })
  }

  const removeStep = (index: number) => {
    const newSteps = formData.steps
      .filter((step: Step) => step.stepIndex !== index)
      .map((step: Step, idx: number) => ({ ...step, stepIndex: idx + 1 }))
    updateFormData({ steps: newSteps })
  }

  return (
    <div className="register-step steps-step">
      <h2 className="step-title">조리 단계</h2>
      <div className="steps-list">
        {formData.steps.map((step: Step) => (
          <div key={step.stepIndex} className="step-item">
            <div className="step-header">
              <span className="step-number">Step {step.stepIndex}</span>
              {step.durationSec > 0 && (
                <span className="step-timer-badge">⏱️ {formatTimerDisplay(step.durationSec)}</span>
              )}
            </div>
            <p>{step.description}</p>
            {step.tip && <div className="step-tip">💡 {step.tip}</div>}
            <button onClick={() => removeStep(step.stepIndex)}>삭제</button>
          </div>
        ))}
      </div>

      <div className="step-form">
        <div className="form-group">
          <label>단계 설명</label>
          <textarea
            value={currentStep.description}
            onChange={(e) => setCurrentStep({ ...currentStep, description: e.target.value })}
            placeholder="조리 과정을 자세히 설명하세요"
            rows={3}
          />
        </div>

        <div className="form-group">
          <label>타이머 설정</label>
          <div className="timer-input-group">
            <input
              type="number"
              placeholder="초"
              value={currentStep.durationSec || ''}
              onChange={(e) => setCurrentStep({ ...currentStep, durationSec: parseInt(e.target.value) || 0 })}
              min="0"
            />
            <span>초</span>
          </div>
          {currentStep.durationSec > 0 && (
            <div className="timer-display-label">
              📍 {formatTimerDisplay(currentStep.durationSec)} (자동 변환)
            </div>
          )}
          <small>60초 이상 입력 시 자동으로 분 단위로 변환되어 표시됩니다</small>
        </div>

        <div className="form-group">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={currentStep.autoNext}
              onChange={(e) => setCurrentStep({ ...currentStep, autoNext: e.target.checked })}
            />
            타이머 완료 후 자동으로 다음 단계로 이동
          </label>
        </div>

        <div className="form-group">
          <label>팁 (선택)</label>
          <input
            type="text"
            value={currentStep.tip}
            onChange={(e) => setCurrentStep({ ...currentStep, tip: e.target.value })}
            placeholder="이 단계에 대한 특별한 팁이 있다면 입력하세요"
          />
        </div>

        <Button variant="secondary" onClick={addStep}>
          + 스텝 추가
        </Button>
      </div>
    </div>
  )
}

// Step 5: 미리보기
const PreviewStep: React.FC<{ formData: any }> = ({ formData }) => {
  return (
    <div className="register-step preview-step">
      <h2 className="step-title">미리보기</h2>
      <div className="preview-content">
        <h3>{formData.title || '레시피 이름'}</h3>
        <p>인분: {formData.servings}인분 | 조리시간: {formData.totalTime}분</p>
        <div className="preview-section">
          <h4>재료</h4>
          {formData.ingredients.map((ing: Ingredient) => (
            <div key={ing.id}>{ing.name} {ing.amount} {ing.unit}</div>
          ))}
        </div>
        <div className="preview-section">
          <h4>조리 단계</h4>
          {formData.steps.map((step: Step) => (
            <div key={step.stepIndex} className="preview-step-item">
              <strong>Step {step.stepIndex}</strong>
              <p>{step.description}</p>
              {step.durationSec > 0 && <span>⏱️ {step.durationSec}초</span>}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

