<?require($_SERVER["DOCUMENT_ROOT"] . "/bitrix/modules/main/include/prolog_before.php"); ?>
<?
CModule::IncludeModule('iblock');
global $USER;
if (!$USER->IsAuthorized()) {
    echo "Error: Unauthorized";
    require($_SERVER["DOCUMENT_ROOT"]."/bitrix/modules/main/include/epilog_after.php");
    die();
}
$id = (int)$_POST['id'];
$name = (string)$_POST['name'];
if ($id <= 0 || $name === '') {
    echo "Error: Invalid request";
    require($_SERVER["DOCUMENT_ROOT"]."/bitrix/modules/main/include/epilog_after.php");
    die();
}
$editGroup = false;
if (str_contains($name, 'group')) {
	$editGroup = true;
	$nVal = $name;
} else {
	$nVal = str_replace("text", "", $name);
}
$formImage = CIBlockElement::GetList (
	Array("ID" => "ASC"),
	Array("IBLOCK_ID" => 5, "ID" => $id),
	false,
	false,
	Array(
		'ID', 
		'NAME',
		'PREVIEW_TEXT',
		'DETAIL_TEXT',
	)
);
while($arFields = $formImage->GetNext()){
	if(!empty($arFields["DETAIL_TEXT"])){
		$arForm = $arFields["DETAIL_TEXT"];
	} else {
		$arForm = $arFields["PREVIEW_TEXT"];
	}
	$arForm = json_decode($arForm, true) ?? [];
	if($editGroup == true){
		$editForm = array_reverse($arForm, true);
		foreach($editForm as $key => $v) {
			if(isset($v['name']) && $v['name'] == $nVal) {
				$arForm[$key]['text'] = trim((string)$_POST['text']);
				break;
			}
		}
	} else {
		$arForm[$nVal]['text'] = trim((string)$_POST['text']);
	}
	$arForm = json_encode($arForm);
}

$el = new CIBlockElement;

$arLoadProductArray = array(
	"DETAIL_TEXT_TYPE" =>"html",
	"DETAIL_TEXT" => $arForm,
);
// с помощью Add обновляем элемент
if ($newElement = $el->Update($id, $arLoadProductArray)) {
    echo "Элемент обновлен: " . $newElement;
} else {
    echo "Error: " . $el->LAST_ERROR;
}?>
<?require($_SERVER["DOCUMENT_ROOT"]."/bitrix/modules/main/include/epilog_after.php");?>